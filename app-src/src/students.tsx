import React, { useState } from 'react';
import { Callout, Closing, FileButton, FileCard, Group, Header, TextField } from '@instinct/files';
import { F } from './lesson';
import { Lang, LangSwitch, useI18n } from './i18n';
import { BrandMark } from './brand';

/* ---------- the saved store ---------- */

export type UnitProgress = { opened: boolean; solved: number[]; at: number };
export type Student = { id: string; name: string; created: number; units: Record<string, UnitProgress>; extId?: string; lang?: Lang };
export type Store = { active: string | null; students: Student[] };

const KEY = 'g9.students.v1';

let memory: Store = { active: null, students: [] };
let persistent = true;
try {
    window.localStorage.setItem('g9.probe', '1');
    window.localStorage.removeItem('g9.probe');
} catch (error) {
    persistent = false;
}

export function storageWorks(): boolean {
    return persistent;
}

export function emptyStore(): Store {
    return { active: null, students: [] };
}

export function loadStore(): Store {
    if (!persistent) return memory;
    try {
        const raw = window.localStorage.getItem(KEY);
        if (!raw) return emptyStore();
        const parsed = JSON.parse(raw) as Store;
        if (!parsed || !Array.isArray(parsed.students)) return emptyStore();
        return { active: parsed.active ?? null, students: parsed.students };
    } catch (error) {
        return emptyStore();
    }
}

export function saveStore(store: Store): void {
    memory = store;
    if (!persistent) return;
    try {
        window.localStorage.setItem(KEY, JSON.stringify(store));
    } catch (error) {
        /* a full or blocked storage keeps the in-memory copy */
    }
}

/* ---------- store operations ---------- */

export function unitKey(subjectId: string, number: string): string {
    return `${subjectId}/${number}`;
}

export function activeStudent(store: Store): Student | null {
    return store.students.find((student) => student.id === store.active) ?? null;
}

function newId(): string {
    return `s${Math.random().toString(36).slice(2, 9)}${Date.now().toString(36).slice(-3)}`;
}

export function addStudent(store: Store, name: string): Store {
    const clean = name.trim().replace(/\s+/g, ' ').slice(0, 40);
    if (!clean) return store;
    const student: Student = { id: newId(), name: clean, created: Date.now(), units: {} };
    return { active: student.id, students: [...store.students, student] };
}

/* A student signing in from the server gets one local profile, keyed by the server id. */
export function ensureProfile(store: Store, extId: string, name: string): Store {
    const existing = store.students.find((student) => student.extId === extId);
    if (existing) {
        const renamed = existing.name === name ? existing : { ...existing, name };
        return {
            active: existing.id,
            students: store.students.map((student) => (student.id === existing.id ? renamed : student)),
        };
    }
    const student: Student = { id: newId(), name: name || 'طالب', created: Date.now(), units: {}, extId };
    return { active: student.id, students: [...store.students, student] };
}

export function switchStudent(store: Store, id: string): Store {
    return store.students.some((student) => student.id === id) ? { ...store, active: id } : store;
}

export function removeStudent(store: Store, id: string): Store {
    const students = store.students.filter((student) => student.id !== id);
    const active = store.active === id ? (students[0]?.id ?? null) : store.active;
    return { active, students };
}

function patchStudent(store: Store, id: string, patch: (student: Student) => Student): Store {
    return { ...store, students: store.students.map((student) => (student.id === id ? patch(student) : student)) };
}

export function markOpened(store: Store, id: string, key: string): Store {
    return patchStudent(store, id, (student) => {
        const current = student.units[key];
        if (current && current.opened) return student;
        return {
            ...student,
            units: { ...student.units, [key]: { opened: true, solved: current?.solved ?? [], at: Date.now() } },
        };
    });
}

export function markSolved(store: Store, id: string, key: string, exercise: number): Store {
    return patchStudent(store, id, (student) => {
        const current = student.units[key] ?? { opened: true, solved: [], at: Date.now() };
        if (current.solved.includes(exercise)) return student;
        return {
            ...student,
            units: { ...student.units, [key]: { ...current, opened: true, solved: [...current.solved, exercise], at: Date.now() } },
        };
    });
}

export function studentTotals(student: Student): { opened: number; finished: number; solved: number } {
    const rows = Object.values(student.units);
    return {
        opened: rows.filter((row) => row.opened).length,
        finished: rows.filter((row) => row.solved.length >= 5).length,
        solved: rows.reduce((total, row) => total + row.solved.length, 0),
    };
}

/* ---------- the name bar ---------- */

export function StudentBar({
    student,
    onMarks,
    onSwitch,
    onLogout,
    onHelp,
}: {
    student: Student;
    onMarks: () => void;
    onSwitch: () => void;
    onLogout?: () => void;
    onHelp?: () => void;
}) {
    const { t, lang, setLang } = useI18n();
    return (
        <div className="app-student-bar">
            <BrandMark size="sm" />
            <span className="app-student-chip">
                <span className="app-student-label">{t('studentLabel')}</span>
                <span className="app-student-name">{student.name}</span>
            </span>
            <span className="app-student-actions">
                <button type="button" className="app-link" onClick={onMarks}>{t('myMarks')}</button>
                {onHelp && (
                    <button type="button" className="app-help" onClick={onHelp} aria-label={t('help')} title={t('help')}>
                        {t('helpMark')}
                    </button>
                )}
                <button type="button" className="app-link" onClick={onSwitch}>{t('switchStudent')}</button>
                {onLogout && <button type="button" className="app-link" onClick={onLogout}>{t('logout')}</button>}
                <LangSwitch lang={lang} onChange={setLang} />
            </span>
        </div>
    );
}

/* ---------- first open: the name ---------- */

export function NameScreen({ onStart }: { onStart: (name: string) => void }) {
    const { t, lang, dir, setLang } = useI18n();
    const [name, setName] = useState('');
    const ready = name.trim().length > 0;
    const go = () => {
        if (ready) onStart(name);
    };

    return (
        <FileCard lang={lang} dir={dir}>
            <div className="app-shell">
                <div className="app-topline">
                    <span />
                    <LangSwitch lang={lang} onChange={setLang} />
                </div>
                <Header title={t('nameTitle')} fact={t('nameFact')} intro={t('nameIntro')} />

                <Group label={t('groupName')} heading>
                    <div className="app-field">
                        <TextField
                            label={t('studentNameField')}
                            value={name}
                            onChange={setName}
                            onKeyDown={(event: React.KeyboardEvent<HTMLInputElement>) => {
                                if (event.key === 'Enter') {
                                    event.preventDefault();
                                    go();
                                }
                            }}
                            autoComplete="off"
                            inputMode="text"
                        />
                    </div>
                    <div className="app-actions">
                        <FileButton variant="primary" onClick={go}>{t('startStudy')}</FileButton>
                    </div>
                </Group>

                <Group label={t('groupHow')} heading>
                    <Callout title={t('calloutLocalTitle')} tone="note">
                        {t('calloutLocalBody')}
                        {!storageWorks() && t('storageOffNote')}
                    </Callout>
                </Group>

                <Closing>{t('nameClosing')}</Closing>
            </div>
        </FileCard>
    );
}

/* ---------- switching and adding ---------- */

export function StudentsScreen({
    store,
    onSwitch,
    onAdd,
    onRemove,
    onBack,
    onLogout,
}: {
    store: Store;
    onSwitch: (id: string) => void;
    onAdd: (name: string) => void;
    onRemove: (id: string) => void;
    onBack: () => void;
    onLogout?: () => void;
}) {
    const { t, lang, dir, setLang } = useI18n();
    const [name, setName] = useState('');
    const [confirming, setConfirming] = useState<string | null>(null);
    const ready = name.trim().length > 0;

    return (
        <FileCard lang={lang} dir={dir}>
            <div className="app-shell">
                <div className="app-topline">
                    <nav className="app-back">
                        <button type="button" className="app-back-link" onClick={onBack}>{t('back')}</button>
                    </nav>
                    <LangSwitch lang={lang} onChange={setLang} />
                </div>

                <Header
                    title={t('studentsTitle')}
                    fact={t('studentsFact', { n: store.students.length })}
                    intro={t('studentsIntro')}
                />

                <Group label={t('groupFiles')} heading>
                    <div className="app-students">
                        {store.students.map((student) => {
                            const totals = studentTotals(student);
                            const isActive = student.id === store.active;
                            return (
                                <div className={isActive ? 'app-student-row is-active' : 'app-student-row'} key={student.id}>
                                    <div className="app-student-main">
                                        <span className="app-student-row-name">{student.name}</span>
                                        <span className="app-student-meta">
                                            {t('studentMeta', { units: totals.opened, solved: totals.solved })}
                                        </span>
                                    </div>
                                    <div className="app-student-row-actions">
                                        {isActive ? (
                                            <span className="app-badge is-ready">{t('openNow')}</span>
                                        ) : (
                                            <button type="button" className="app-link" onClick={() => onSwitch(student.id)}>{t('open')}</button>
                                        )}
                                        {confirming === student.id ? (
                                            <>
                                                <button type="button" className="app-link is-danger" onClick={() => { onRemove(student.id); setConfirming(null); }}>
                                                    {t('confirmDelete')}
                                                </button>
                                                <button type="button" className="app-link" onClick={() => setConfirming(null)}>{t('cancel')}</button>
                                            </>
                                        ) : (
                                            <button type="button" className="app-link" onClick={() => setConfirming(student.id)}>{t('delete')}</button>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </Group>

                <Group label={t('groupNewStudent')} heading>
                    <div className="app-field">
                        <TextField
                            label={t('newStudentName')}
                            value={name}
                            onChange={setName}
                            onKeyDown={(event: React.KeyboardEvent<HTMLInputElement>) => {
                                if (event.key === 'Enter' && ready) {
                                    event.preventDefault();
                                    onAdd(name);
                                    setName('');
                                }
                            }}
                            autoComplete="off"
                            inputMode="text"
                        />
                    </div>
                    <div className="app-actions">
                        <FileButton
                            variant="primary"
                            onClick={() => {
                                if (!ready) return;
                                onAdd(name);
                                setName('');
                            }}
                        >
                            {t('addStudent')}
                        </FileButton>
                    </div>
                    <p className="app-progress-note">{t('deleteNote')}</p>
                </Group>

                {onLogout && (
                    <Group label={t('groupSession')} heading>
                        <p className="app-progress-note">{t('logoutNote')}</p>
                        <div className="app-actions">
                            <FileButton variant="ghost" onClick={onLogout}>{t('logoutDevice')}</FileButton>
                        </div>
                    </Group>
                )}

                <Closing>{storageWorks() ? t('studentsClosingSaved') : t('studentsClosingSession')}</Closing>
            </div>
        </FileCard>
    );
}

/* ---------- marks ---------- */

export type MarksUnit = { number: string; label: string; key: string; total: number };
export type MarksSubject = { id: string; name: string; units: MarksUnit[] };

export function MarksScreen({
    student,
    plan,
    onOpenUnit,
    onBack,
}: {
    student: Student;
    plan: MarksSubject[];
    onOpenUnit: (subjectId: string, number: string) => void;
    onBack: () => void;
}) {
    const { t, lang, dir, setLang } = useI18n();
    const totals = studentTotals(student);

    return (
        <FileCard lang={lang} dir={dir}>
            <div className="app-shell">
                <div className="app-topline">
                    <nav className="app-back">
                        <button type="button" className="app-back-link" onClick={onBack}>{t('back')}</button>
                    </nav>
                    <LangSwitch lang={lang} onChange={setLang} />
                </div>

                <Header
                    title={t('marksTitle', { name: student.name })}
                    fact={t('marksFact', { n: totals.solved })}
                    intro={t('marksIntro')}
                />

                <div className="app-progress">
                    <div className="app-progress-row">
                        <span className="app-progress-label">{t('unitsCompleted')}</span>
                        <span className="app-progress-count">
                            {t('countOf', {
                                a: totals.finished,
                                b: plan.reduce((total, subject) => total + subject.units.length, 0),
                            })}
                        </span>
                    </div>
                    <div
                        className="app-progress-track"
                        role="progressbar"
                        aria-valuemin={0}
                        aria-valuemax={plan.reduce((total, subject) => total + subject.units.length, 0)}
                        aria-valuenow={totals.finished}
                        aria-label={t('unitsCompleted')}
                    >
                        <div
                            className="app-progress-fill"
                            style={{
                                width: `${Math.round(
                                    (totals.finished / Math.max(1, plan.reduce((total, subject) => total + subject.units.length, 0))) * 100,
                                )}%`,
                            }}
                        />
                    </div>
                    <p className="app-progress-note">
                        {t('marksNote', { opened: totals.opened, solved: totals.solved })}
                        {storageWorks() ? t('marksNoteSaved') : t('marksNoteSession')}
                    </p>
                </div>

                {plan.map((subject) => {
                    const rows = subject.units.map((unit) => {
                        const progress = student.units[unit.key];
                        return { unit, solved: progress?.solved.length ?? 0, opened: Boolean(progress?.opened) };
                    });
                    const subjectSolved = rows.reduce((total, row) => total + row.solved, 0);
                    const subjectTotal = rows.reduce((total, row) => total + row.unit.total, 0);
                    return (
                        <Group label={subject.name} heading key={subject.id}>
                            <div className="app-marks-subject">
                                <p className="app-marks-sum">
                                    {t('perSubject', { n: subjectSolved, m: subjectTotal })}
                                </p>
                                <div className="app-marks-list">
                                    {rows.map(({ unit, solved, opened }) => (
                                        <button
                                            type="button"
                                            key={unit.key}
                                            className="app-mark is-open"
                                            onClick={() => onOpenUnit(subject.id, unit.number)}
                                        >
                                            <span className="app-mark-name">
                                                <F>{unit.number}</F> {unit.label}
                                            </span>
                                            <span className={solved >= unit.total ? 'app-mark-score is-full' : 'app-mark-score'}>
                                                {opened ? (
                                                    <>
                                                        <F>{solved}</F> / <F>{unit.total}</F>
                                                    </>
                                                ) : (
                                                    t('notStarted')
                                                )}
                                            </span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </Group>
                    );
                })}

                <Closing>{storageWorks() ? t('marksClosingSaved') : t('marksClosingSession')}</Closing>
            </div>
        </FileCard>
    );
}
