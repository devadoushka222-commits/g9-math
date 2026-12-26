import React, { useCallback, useEffect, useState } from 'react';
import { Callout, Closing, FileButton, FileCard, Group, Header, TextField } from '@instinct/files';
import { F } from './lesson';
import { Lang, LangSwitch, dirOf, trialLabel, useI18n } from './i18n';
import { BrandMark } from './brand';

/* The subscription gate: the app asks the Worker whether this student may open it. */

export type GateStudent = {
    id: string;
    name: string;
    status: 'active' | 'expired' | 'suspended';
    paidUntil: string;
    daysLeft: number;
};

export type Plan = 'monthly' | 'term' | 'yearly';

export type GateConfig = {
    whish: string;
    whishLocal: string;
    currency: string;
    prices: Record<Plan, number>;
    trialDays: number;
};

const CONFIG_FALLBACK: GateConfig = {
    whish: '',
    whishLocal: '',
    currency: 'USD',
    prices: { monthly: 20, term: 50, yearly: 120 },
    trialDays: 7,
};

type GateState =
    | { phase: 'checking' }
    | { phase: 'register'; error: string }
    | { phase: 'login'; error: string; detail?: string }
    | { phase: 'blocked'; reason: 'expired' | 'suspended' | 'stale' | 'unauthorized'; student?: GateStudent }
    | { phase: 'renew'; student: GateStudent }
    | { phase: 'open'; student: GateStudent; offline: boolean };

const SESSION_KEY = 'g9.session.v1';
const DEVICE_KEY = 'g9.device.v1';
const STATUS_KEY = 'g9.status.v1';
const GRACE_DAYS = 7;
const TIMEOUT_MS = 6000;
const REVALIDATE_MS = 5 * 60 * 1000;

function apiBase(): string {
    const win = globalThis as { window?: { G9_API?: string } };
    return (win.window && win.window.G9_API) || '';
}

function storageGet(key: string): string | null {
    try {
        return window.localStorage.getItem(key);
    } catch (error) {
        return null;
    }
}

function storageSet(key: string, value: string): void {
    try {
        window.localStorage.setItem(key, value);
    } catch (error) {
        /* ignore */
    }
}

function storageDrop(key: string): void {
    try {
        window.localStorage.removeItem(key);
    } catch (error) {
        /* ignore */
    }
}

/* One id per install, kept on the phone. The server binds the student to the first
   id it sees; a different phone gets a clear refusal instead of a second login. */
let deviceMemory = '';

function deviceId(): string {
    if (deviceMemory) return deviceMemory;
    const kept = storageGet(DEVICE_KEY);
    if (kept && /^[a-f0-9]{32}$/.test(kept)) {
        deviceMemory = kept;
        return kept;
    }
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    const made = Array.from(bytes)
        .map((byte) => byte.toString(16).padStart(2, '0'))
        .join('');
    storageSet(DEVICE_KEY, made);
    deviceMemory = made;
    return made;
}

export function normName(value: string): string {
    return String(value || '')
        .replace(/[\u064B-\u0652\u0640]/g, '')
        .replace(/[أإآٱ]/g, 'ا')
        .replace(/ى/g, 'ي')
        .replace(/ة/g, 'ه')
        .replace(/\s+/g, ' ')
        .trim()
        .toLowerCase();
}

/* Dates reach the student from the server as 2026-12-22; show them the way the dashboard does,
   in the language the student is reading. */
const MONTHS: Record<string, string[]> = {
    ar: [
        'كانون الثاني', 'شباط', 'آذار', 'نيسان', 'أيار', 'حزيران',
        'تموز', 'آب', 'أيلول', 'تشرين الأول', 'تشرين الثاني', 'كانون الأول',
    ],
    fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};

export function formatDate(iso: string, lang: Lang): string {
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || ''));
    if (!match) return String(iso || '');
    const month = MONTHS[lang] && MONTHS[lang][Number(match[2]) - 1];
    if (!month) return String(iso || '');
    return `${Number(match[3])} ${month} ${match[1]}`;
}

function hex(buffer: ArrayBuffer): string {
    return Array.from(new Uint8Array(buffer))
        .map((byte) => byte.toString(16).padStart(2, '0'))
        .join('');
}

export async function clientHash(password: string, nameKey: string): Promise<string> {
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits(
        { name: 'PBKDF2', salt: encoder.encode(`g9:${nameKey}`), iterations: 150000, hash: 'SHA-256' },
        key,
        256,
    );
    return hex(bits);
}

type CachedStatus = { student: GateStudent; at: number };

function readCache(): CachedStatus | null {
    const raw = storageGet(STATUS_KEY);
    if (!raw) return null;
    try {
        const parsed = JSON.parse(raw) as CachedStatus;
        if (!parsed || !parsed.student || typeof parsed.at !== 'number') return null;
        return parsed;
    } catch (error) {
        return null;
    }
}

async function fetchStatus(
    token: string,
): Promise<{ kind: 'ok'; student: GateStudent } | { kind: 'unauthorized' } | { kind: 'device' } | { kind: 'offline' }> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
        const response = await fetch(`${apiBase()}/api/me`, {
            headers: { authorization: `Bearer ${token}`, 'x-g9-device': deviceId() },
            signal: controller.signal,
            cache: 'no-store',
        });
        if (response.status === 401) return { kind: 'unauthorized' };
        if (response.status === 403) return { kind: 'device' };
        if (!response.ok) return { kind: 'offline' };
        const data = (await response.json()) as { student: GateStudent };
        if (!data || !data.student) return { kind: 'offline' };
        return { kind: 'ok', student: data.student };
    } catch (error) {
        return { kind: 'offline' };
    } finally {
        clearTimeout(timer);
    }
}

/* ---------- screens ---------- */

async function fetchConfig(): Promise<GateConfig> {
    const base = apiBase();
    if (!base) return CONFIG_FALLBACK;
    try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
        let response: Response;
        try {
            response = await fetch(`${base}/api/config`, { signal: controller.signal });
        } finally {
            clearTimeout(timer);
        }
        if (!response.ok) return CONFIG_FALLBACK;
        const data = (await response.json().catch(() => ({}))) as Partial<GateConfig>;
        return {
            whish: String(data.whish || CONFIG_FALLBACK.whish),
            whishLocal: String(data.whishLocal || data.whish || CONFIG_FALLBACK.whishLocal),
            currency: String(data.currency || CONFIG_FALLBACK.currency),
            prices: { ...CONFIG_FALLBACK.prices, ...(data.prices || {}) },
            trialDays: Number(data.trialDays) || CONFIG_FALLBACK.trialDays,
        };
    } catch (error) {
        return CONFIG_FALLBACK;
    }
}

async function registerAccount(
    name: string,
    password: string,
): Promise<{ ok: true; token: string; student: GateStudent } | { ok: false; error: string }> {
    const base = apiBase();
    const hash = await clientHash(password, normName(name));
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    let response: Response;
    try {
        response = await fetch(`${base}/api/register`, {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'x-g9-device': deviceId() },
            body: JSON.stringify({ name, hash }),
            signal: controller.signal,
        });
    } catch (error) {
        return { ok: false, error: 'network' };
    } finally {
        clearTimeout(timer);
    }
    const data = (await response.json().catch(() => ({}))) as { token?: string; student?: GateStudent; error?: string };
    if (!response.ok || !data.token || !data.student) {
        return { ok: false, error: data.error || `server_${response.status}` };
    }
    return { ok: true, token: data.token, student: data.student };
}

async function claimPayment(plan: Plan): Promise<{ ok: boolean; error?: string }> {
    const base = apiBase();
    const raw = storageGet(SESSION_KEY);
    let token = '';
    try {
        token = (JSON.parse(raw || '{}') as { token?: string }).token || '';
    } catch (error) {
        token = '';
    }
    if (!token) return { ok: false, error: 'unauthorized' };
    try {
        const response = await fetch(`${base}/api/payment-claim`, {
            method: 'POST',
            headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
            body: JSON.stringify({ plan }),
        });
        const data = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string };
        return { ok: response.ok && !!data.ok, error: data.error };
    } catch (error) {
        return { ok: false, error: 'network' };
    }
}

function Frame({ children }: { children: React.ReactNode }) {
    const { lang, dir } = useI18n();
    return (
        <FileCard lang={lang} dir={dir}>
            <div className="app-shell">{children}</div>
        </FileCard>
    );
}

function CheckingScreen() {
    const { t } = useI18n();
    return (
        <Frame>
            <Header title={t('checkingTitle')} fact={t('checkingFact')} intro={t('checkingIntro')} />
        </Frame>
    );
}

function LoginScreen({
    error,
    detail,
    busy,
    onLogin,
    onRegister,
    trialDays,
    lang,
    onLangChange,
}: {
    error: string;
    detail?: string;
    busy: boolean;
    onLogin: (name: string, password: string) => void;
    onRegister: () => void;
    trialDays: number;
    lang: Lang;
    onLangChange: (lang: Lang) => void;
}) {
    const { t, dir } = useI18n();
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const ready = name.trim().length > 1 && password.length > 2;
    const trialText = trialLabel(trialDays, lang);

    const submit = () => {
        if (!ready || busy) return;
        onLogin(name, password);
    };

    return (
        <FileCard lang={lang} dir={dir}>
            <div className="app-shell app-gate">
                <div className="app-topline">
                    <span />
                    <LangSwitch lang={lang} onChange={onLangChange} />
                </div>
                <div className="app-brand-block">
                    <BrandMark size="lg" />
                </div>
                <Header title={t('loginTitle')} intro={t('loginIntro')} />
                <div className="app-newstudent">
                    <p className="app-newstudent-guide">
                        <span className="app-newstudent-arrow" aria-hidden="true">↓</span>
                        <span>{t('newStudentLine', { trial: trialText })}</span>
                    </p>
                    <div className="app-newstudent-cta">
                        <FileButton variant="primary" onClick={onRegister}>
                            {t('registerCta', { trial: trialText })}
                        </FileButton>
                    </div>
                </div>
                <Group label={t('groupYourData')} heading>
                    <div className="app-field">
                        <TextField
                            label={t('fieldName')}
                            value={name}
                            onChange={setName}
                            onKeyDown={(event: React.KeyboardEvent<HTMLInputElement>) => {
                                if (event.key === 'Enter') {
                                    event.preventDefault();
                                    submit();
                                }
                            }}
                            autoComplete="username"
                            inputMode="text"
                        />
                    </div>
                    <div className="app-field">
                        <TextField
                            label={t('fieldPassword')}
                            value={password}
                            onChange={setPassword}
                            onKeyDown={(event: React.KeyboardEvent<HTMLInputElement>) => {
                                if (event.key === 'Enter') {
                                    event.preventDefault();
                                    submit();
                                }
                            }}
                            autoComplete="current-password"
                            inputMode="text"
                        />
                    </div>
                    {error && (
                        <p className="app-feedback" data-verdict="wrong" role="status">
                            {error === 'errServer' ? t('errServer', { code: detail || '' }) : t(error)}
                        </p>
                    )}
                    {error === 'errInvalidLogin' && <p className="app-feedback-hint">{t('errNoAccountHint')}</p>}
                    <div className="app-actions">
                        <FileButton variant="primary" onClick={submit}>
                            {busy ? t('signingIn') : t('signIn')}
                        </FileButton>
                        {(error === 'errServer' || error === 'errNetwork') && !busy && (
                            <FileButton variant="secondary" onClick={submit}>
                                {t('retry')}
                            </FileButton>
                        )}
                    </div>
                </Group>
                <Group label={t('groupNoAccount')} heading>
                    <Callout title={t('calloutSubTitle')} tone="note">
                        {t('calloutSubBody')}
                    </Callout>
                </Group>
                <Closing>{t('gateClosing')}</Closing>
            </div>
        </FileCard>
    );
}

function RegisterScreen({
    error,
    busy,
    trialDays,
    onRegister,
    onBack,
    lang,
    onLangChange,
}: {
    error: string;
    busy: boolean;
    trialDays: number;
    onRegister: (name: string, password: string) => void;
    onBack: () => void;
    lang: Lang;
    onLangChange: (lang: Lang) => void;
}) {
    const { t, dir } = useI18n();
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [localError, setLocalError] = useState('');
    const trialText = trialLabel(trialDays, lang);

    const submit = () => {
        if (busy) return;
        if (name.trim().length < 2) {
            setLocalError('errRegisterName');
            return;
        }
        if (password.length < 6) {
            setLocalError('errRegisterPass');
            return;
        }
        if (password !== confirm) {
            setLocalError('errRegisterMatch');
            return;
        }
        setLocalError('');
        onRegister(name.trim(), password);
    };

    const shown = localError || error;

    return (
        <FileCard lang={lang} dir={dir}>
            <div className="app-shell app-gate">
                <div className="app-topline">
                    <span />
                    <LangSwitch lang={lang} onChange={onLangChange} />
                </div>
                <div className="app-brand-block">
                    <BrandMark size="lg" />
                </div>
                <Header title={t('registerTitle')} fact={t('trialBadge')} intro={t('registerIntro', { trial: trialText })} />
                <Group label={t('groupYourData')} heading>
                    <div className="app-field">
                        <TextField label={t('fieldName')} value={name} onChange={setName} autoComplete="username" inputMode="text" />
                    </div>
                    <div className="app-field">
                        <TextField
                            label={t('fieldPassword')}
                            value={password}
                            onChange={setPassword}
                            autoComplete="new-password"
                            inputMode="text"
                        />
                    </div>
                    <div className="app-field">
                        <TextField
                            label={t('fieldPasswordConfirm')}
                            value={confirm}
                            onChange={setConfirm}
                            autoComplete="new-password"
                            inputMode="text"
                        />
                    </div>
                    {shown && (
                        <p className="app-feedback" data-verdict="wrong" role="status">
                            {t(shown)}
                        </p>
                    )}
                    <div className="app-actions">
                        <FileButton variant="primary" onClick={submit}>
                            {busy ? t('registerBusy') : t('registerCta', { trial: trialText })}
                        </FileButton>
                        <FileButton variant="ghost" onClick={onBack}>
                            {t('registerBack')}
                        </FileButton>
                    </div>
                </Group>
                <Closing>{t('gateClosing')}</Closing>
            </div>
        </FileCard>
    );
}

function PayGroup({
    config,
    claim,
    onClaim,
    lang,
}: {
    config: GateConfig;
    claim: 'idle' | 'sending' | 'sent' | 'error';
    onClaim: (plan: Plan) => void;
    lang: Lang;
}) {
    const { t } = useI18n();
    const whish = (lang === 'ar' ? config.whishLocal || config.whish : config.whish) || '—';
    return (
        <Group label={t('groupPay')} heading>
            <p className="app-progress-note">{t('payIntro', { whish })}</p>
            {claim === 'sent' ? (
                <Callout title={t('payClaimSentTitle')} tone="note">
                    {t('payClaimSentBody')}
                </Callout>
            ) : (
                <div className="app-actions">
                    <FileButton variant="primary" onClick={() => onClaim('monthly')}>
                        {t('payPlanMonthly', { usd: config.prices.monthly })}
                    </FileButton>
                    <FileButton variant="secondary" onClick={() => onClaim('term')}>
                        {t('payPlanTerm', { usd: config.prices.term })}
                    </FileButton>
                    <FileButton variant="secondary" onClick={() => onClaim('yearly')}>
                        {t('payPlanYearly', { usd: config.prices.yearly })}
                    </FileButton>
                </div>
            )}
            {claim === 'sending' && <p className="app-progress-note">{t('payClaiming')}</p>}
            {claim === 'error' && (
                <p className="app-feedback" data-verdict="wrong" role="status">
                    {t('payClaimErr')}
                </p>
            )}
        </Group>
    );
}

/* Last three days of a subscription: a thin bar above the app, never a pop-up. */
function RenewBar({ days, config, lang, onOpen }: { days: number; config: GateConfig; lang: Lang; onOpen: () => void }) {
    const { t } = useI18n();
    /* The teacher never gets the student's phone number, so the number they can pay to sits in the
       reminder itself: the student sees it without tapping anything. */
    const whish = (lang === 'ar' ? config.whishLocal || config.whish : config.whish) || '—';
    const text = days <= 0 ? t('renewBarToday', { whish }) : days === 1 ? t('renewBarOne', { whish }) : t('renewBar', { days, whish });
    return (
        <div className="app-renew" role="status">
            <span>{text}</span>
            <FileButton variant="primary" onClick={onOpen}>
                {t('renewCta')}
            </FileButton>
        </div>
    );
}

function RenewScreen({
    days,
    config,
    claim,
    onClaim,
    onBack,
    lang,
    onLangChange,
}: {
    days: number;
    config: GateConfig;
    claim: 'idle' | 'sending' | 'sent' | 'error';
    onClaim: (plan: Plan) => void;
    onBack: () => void;
    lang: Lang;
    onLangChange: (lang: Lang) => void;
}) {
    const { t, dir } = useI18n();
    return (
        <FileCard lang={lang} dir={dir}>
            <div className="app-shell">
                <div className="app-topline">
                    <LangSwitch lang={lang} onChange={onLangChange} />
                </div>
                <Header
                    title={
                        days <= 0
                            ? t('renewBarToday', { whish: (lang === 'ar' ? config.whishLocal || config.whish : config.whish) || '—' })
                            : days <= 1
                              ? t('renewBarOne', { whish: (lang === 'ar' ? config.whishLocal || config.whish : config.whish) || '—' })
                              : t('renewTitleDays', { days })
                    }
                    fact={t('renewTitle')}
                    intro={t('renewIntro')}
                />
                <PayGroup config={config} claim={claim} onClaim={onClaim} lang={lang} />
                <div className="app-actions">
                    <FileButton variant="ghost" onClick={onBack}>
                        {t('renewBack')}
                    </FileButton>
                </div>
                <Closing>{t('closingTeacher')}</Closing>
            </div>
        </FileCard>
    );
}

function BlockedScreen({
    reason,
    student,
    onRetry,
    onLogout,
    config,
    claim,
    onClaim,
    lang,
    onLangChange,
}: {
    reason: 'expired' | 'suspended' | 'stale' | 'unauthorized' | 'device';
    student?: GateStudent;
    onRetry: () => void;
    onLogout: () => void;
    config: GateConfig;
    claim: 'idle' | 'sending' | 'sent' | 'error';
    onClaim: (plan: Plan) => void;
    lang: Lang;
    onLangChange: (lang: Lang) => void;
}) {
    const { t, dir } = useI18n();
    const title =
        reason === 'suspended'
            ? t('blockedSuspended')
            : reason === 'expired'
              ? t('blockedExpired')
              : reason === 'device'
                ? t('blockedDevice')
                : reason === 'stale'
                  ? t('blockedStale')
                  : t('blockedUnauthorized');

    const body =
        reason === 'suspended'
            ? t('bodySuspended')
            : reason === 'expired'
              ? student
                  ? t('bodyExpired', { date: formatDate(student.paidUntil, lang) })
                  : t('bodyExpiredNoDate')
              : reason === 'device'
                ? t('bodyDevice')
                : reason === 'stale'
                  ? t('bodyStale')
                  : t('bodyUnauthorized');

    const statusWord = student
        ? student.status === 'active'
            ? t('statusActive')
            : student.status === 'suspended'
              ? t('statusSuspended')
              : t('statusExpired')
        : '';

    return (
        <FileCard lang={lang} dir={dir}>
            <div className="app-shell">
                <div className="app-topline">
                    <LangSwitch lang={lang} onChange={onLangChange} />
                </div>
                <Header title={title} fact={student ? student.name : t('lastKnown')} intro={body} />
                <Group label={t('groupWhatToDo')} heading>
                    <div className="app-actions">
                        <FileButton variant="primary" onClick={onRetry}>
                            {t('retry')}
                        </FileButton>
                        <FileButton variant="ghost" onClick={onLogout}>
                            {t('signOut')}
                        </FileButton>
                    </div>
                    {student && (
                        <p className="app-progress-note">
                            {t('lastKnown')}: <F>{statusWord}</F>
                            {student.paidUntil ? <> · {t('endsOn', { date: formatDate(student.paidUntil, lang) })}</> : null}
                        </p>
                    )}
                </Group>
                {reason === 'expired' && (
                    <PayGroup config={config} claim={claim} onClaim={onClaim} lang={lang} />
                )}
                <Closing>{t('closingTeacher')}</Closing>
            </div>
        </FileCard>
    );
}

function OfflineBanner({ student }: { student: GateStudent }) {
    const { t } = useI18n();
    return (
        <div className="app-offline" role="status">
            <span>{t('offlineBanner', { days: Math.max(0, student.daysLeft) })}</span>
        </div>
    );
}

/* ---------- the gate ---------- */

export function Gate({
    lang,
    onLangChange,
    children,
}: {
    lang: Lang;
    onLangChange: (lang: Lang) => void;
    children: (student: GateStudent, extra: { offline: boolean; onLogout: () => void }) => React.ReactNode;
}) {
    const base = apiBase();
    const [state, setState] = useState<GateState>(base ? { phase: 'checking' } : { phase: 'login', error: '' });
    const [busy, setBusy] = useState(false);
    const [config, setConfig] = useState<GateConfig>(CONFIG_FALLBACK);
    const [claim, setClaim] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

    useEffect(() => {
        let alive = true;
        void fetchConfig().then((next) => {
            if (alive) setConfig(next);
        });
        return () => {
            alive = false;
        };
    }, []);

    const logout = useCallback(() => {
        storageDrop(SESSION_KEY);
        storageDrop(STATUS_KEY);
        setState({ phase: 'login', error: '' });
    }, []);

    const check = useCallback(async () => {
        const raw = storageGet(SESSION_KEY);
        if (!raw) {
            setState({ phase: 'login', error: '' });
            return;
        }
        let token = '';
        try {
            token = (JSON.parse(raw) as { token?: string }).token || '';
        } catch (error) {
            token = '';
        }
        if (!token) {
            setState({ phase: 'login', error: '' });
            return;
        }

        setState({ phase: 'checking' });
        const result = await fetchStatus(token);
        if (result.kind === 'ok') {
            const student = result.student;
            if (student.status === 'active') {
                storageSet(STATUS_KEY, JSON.stringify({ student, at: Date.now() }));
                setState({ phase: 'open', student, offline: false });
            } else {
                setState({ phase: 'blocked', reason: student.status === 'suspended' ? 'suspended' : 'expired', student });
            }
            return;
        }
        if (result.kind === 'device') {
            /* The account is now bound to another phone: keep the token, show the refusal. */
            setState({ phase: 'blocked', reason: 'device' });
            return;
        }
        if (result.kind === 'unauthorized') {
            /* The server answered and does not recognise this session: a suspension or a deleted
               student must lock here and now, so the offline grace does not apply. */
            storageDrop(SESSION_KEY);
            storageDrop(STATUS_KEY);
            setState({ phase: 'login', error: '' });
            return;
        }

        const cache = readCache();
        if (cache && cache.student.status === 'active' && Date.now() - cache.at < GRACE_DAYS * 86400000) {
            setState({ phase: 'open', student: cache.student, offline: true });
        } else if (cache) {
            setState({ phase: 'blocked', reason: 'stale', student: cache.student });
        } else {
            setState({ phase: 'blocked', reason: 'stale' });
        }
    }, []);

    useEffect(() => {
        if (!base) return;
        void check();
    }, [base, check]);

    /* The server stays the judge while the app is open: a deleted, suspended or expired
       account closes the app on the next look, and a network failure changes nothing. */
    const revalidate = useCallback(async () => {
        const raw = storageGet(SESSION_KEY);
        if (!raw) return;
        let token = '';
        try {
            token = (JSON.parse(raw) as { token?: string }).token || '';
        } catch (error) {
            token = '';
        }
        if (!token) return;
        const result = await fetchStatus(token);
        if (result.kind === 'ok') {
            const student = result.student;
            if (student.status === 'active') {
                storageSet(STATUS_KEY, JSON.stringify({ student, at: Date.now() }));
                setState((prev) => (prev.phase === 'open' ? { phase: 'open', student, offline: false } : prev));
            } else {
                setState({ phase: 'blocked', reason: student.status === 'suspended' ? 'suspended' : 'expired', student });
            }
            return;
        }
        if (result.kind === 'device') {
            setState({ phase: 'blocked', reason: 'device' });
            return;
        }
        if (result.kind === 'unauthorized') {
            storageDrop(SESSION_KEY);
            storageDrop(STATUS_KEY);
            setState({ phase: 'login', error: '' });
        }
        /* offline: keep what is on screen; the next look tries again. */
    }, []);

    useEffect(() => {
        if (!base || state.phase !== 'open') return;
        const timer = setInterval(() => {
            void revalidate();
        }, REVALIDATE_MS);
        const onVisible = () => {
            if (document.visibilityState === 'visible') void revalidate();
        };
        document.addEventListener('visibilitychange', onVisible);
        window.addEventListener('focus', onVisible);
        return () => {
            clearInterval(timer);
            document.removeEventListener('visibilitychange', onVisible);
            window.removeEventListener('focus', onVisible);
        };
    }, [base, state.phase, revalidate]);

    const login = useCallback(
        async (name: string, password: string) => {
            setBusy(true);
            try {
                const hash = await clientHash(password, normName(name));
                const controller = new AbortController();
                const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
                let response: Response;
                try {
                    response = await fetch(`${base}/api/login`, {
                        method: 'POST',
                        headers: { 'content-type': 'application/json', 'x-g9-device': deviceId() },
                        body: JSON.stringify({ name, hash }),
                        signal: controller.signal,
                    });
                } finally {
                    clearTimeout(timer);
                }
                if (!response.ok) {
                    /* The server answered: say what it said. Only a thrown fetch is a connection fault. */
                    const refusal = (await response.json().catch(() => ({}))) as { error?: string };
                    const code = refusal.error || '';
                    if (response.status === 401 || code === 'invalid_login') {
                        setState({ phase: 'login', error: 'invalid' });
                        return;
                    }
                    if (response.status === 403 || code === 'device_locked') {
                        setState({ phase: 'login', error: 'device' });
                        return;
                    }
                    if (response.status === 429 || code === 'rate_limited') {
                        setState({ phase: 'login', error: 'limited' });
                        return;
                    }
                    setState({
                        phase: 'login',
                        error: 'server',
                        detail: code ? `${response.status} ${code}` : String(response.status),
                    });
                    return;
                }
                const data = (await response.json()) as { token: string; student: GateStudent };
                storageSet(SESSION_KEY, JSON.stringify({ token: data.token, at: Date.now() }));
                const student = data.student;
                if (student.status === 'active') {
                    storageSet(STATUS_KEY, JSON.stringify({ student, at: Date.now() }));
                    setState({ phase: 'open', student, offline: false });
                } else {
                    setState({ phase: 'blocked', reason: student.status === 'suspended' ? 'suspended' : 'expired', student });
                }
            } catch (error) {
                setState({ phase: 'login', error: 'network' });
            } finally {
                setBusy(false);
            }
        },
        [base],
    );

    const register = useCallback(async (name: string, password: string) => {
        setBusy(true);
        const result = await registerAccount(name, password);
        setBusy(false);
        if (!result.ok) {
            const code = result.error || '';
            if (code === 'name_taken') {
                setState({ phase: 'register', error: 'errRegisterTaken' });
            } else if (code === 'trial_used') {
                setState({ phase: 'register', error: 'errRegisterTrial' });
            } else if (code === 'rate_limited') {
                setState({ phase: 'register', error: 'errRateLimited' });
            } else if (code === 'network') {
                setState({ phase: 'register', error: 'errNetwork' });
            } else {
                setState({ phase: 'register', error: 'errServer' });
            }
            return;
        }
        storageSet(SESSION_KEY, JSON.stringify({ token: result.token, at: Date.now() }));
        storageSet(STATUS_KEY, JSON.stringify({ student: result.student, at: Date.now() }));
        setState({ phase: 'open', student: result.student, offline: false });
    }, []);

    const sendClaim = useCallback(async (plan: Plan) => {
        setClaim('sending');
        const result = await claimPayment(plan);
        setClaim(result.ok || result.error === 'pending' ? 'sent' : 'error');
    }, []);

    if (!base) {
        return (
            <>
                {children(
                    { id: 'local', name: '', status: 'active', paidUntil: '', daysLeft: 0 },
                    { offline: false, onLogout: () => {} },
                )}
            </>
        );
    }

    if (state.phase === 'checking') return <CheckingScreen />;
    if (state.phase === 'login') {
        const message =
            state.error === 'invalid'
                ? 'errInvalidLogin'
                : state.error === 'limited'
                  ? 'errRateLimited'
                  : state.error === 'device'
                    ? 'errDeviceLocked'
                    : state.error === 'server'
                      ? 'errServer'
                      : state.error === 'network'
                        ? 'errNetwork'
                        : '';
        return (
            <LoginScreen
                error={message}
                detail={state.detail}
                busy={busy}
                onLogin={login}
                onRegister={() => setState({ phase: 'register', error: '' })}
                trialDays={config.trialDays}
                lang={lang}
                onLangChange={onLangChange}
            />
        );
    }
    if (state.phase === 'register') {
        return (
            <RegisterScreen
                error={state.error}
                busy={busy}
                trialDays={config.trialDays}
                onRegister={register}
                onBack={() => setState({ phase: 'login', error: '' })}
                lang={lang}
                onLangChange={onLangChange}
            />
        );
    }
    if (state.phase === 'blocked') {
        return (
            <BlockedScreen
                reason={state.reason}
                student={state.student}
                onRetry={() => void check()}
                onLogout={logout}
                config={config}
                claim={claim}
                onClaim={sendClaim}
                lang={lang}
                onLangChange={onLangChange}
            />
        );
    }

    if (state.phase === 'renew') {
        const left = state.student.daysLeft;
        return (
            <RenewScreen
                days={left}
                config={config}
                claim={claim}
                onClaim={sendClaim}
                onBack={() => setState({ phase: 'open', student: state.student, offline: false })}
                lang={lang}
                onLangChange={onLangChange}
            />
        );
    }

    const daysLeft = state.student.daysLeft;
    const showRenew = state.student.status === 'active' && daysLeft <= 3;
    const renewDays = Math.max(0, Math.min(3, daysLeft));

    return (
        <>
            {state.offline && <OfflineBanner student={state.student} />}
            {showRenew && (
                <RenewBar
                    days={renewDays}
                    config={config}
                    lang={lang}
                    onOpen={() => setState({ phase: 'renew', student: state.student })}
                />
            )}
            {children(state.student, { offline: state.offline, onLogout: logout })}
        </>
    );
}
