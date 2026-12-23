import React, { useEffect, useState } from 'react';
import { Callout, Closing, FileCard, Group, Header } from '@instinct/files';
import { ExamEntry, ExamRun, ExamsScreen, ExamScores, readScores } from './exams-index';
import { F, Lesson, LessonPage, PlayIcon } from './lesson';
import { unitVideo, unitVideoSources } from './videos';
import { subjects, readyCount, unitCount, unitNote, Subject, Unit } from './data';
import { Gate, GateStudent } from './gate';
import { Lang, LangProvider, LangSwitch, dirOf, translate, useI18n } from './i18n';
import { UpdateBar } from './update';
import {
    MarksScreen,
    MarksSubject,
    NameScreen,
    Student,
    StudentBar,
    StudentsScreen,
    Store,
    activeStudent,
    addStudent,
    emptyStore,
    ensureProfile,
    loadStore,
    markOpened,
    markSolved,
    removeStudent,
    saveStore,
    storageWorks,
    studentTotals,
    switchStudent,
    unitKey,
} from './students';
import { m1 } from './units/m1';
import { m2 } from './units/m2';
import { m3 } from './units/m3';
import { m4 } from './units/m4';
import { m5 } from './units/m5';
import { m6 } from './units/m6';
import { m7 } from './units/m7';
import { m8 } from './units/m8';
import { m9 } from './units/m9';
import { m10 } from './units/m10';
import { m11 } from './units/m11';
import { m12 } from './units/m12';
import { p1 } from './units/p1';
import { p2 } from './units/p2';
import { p3 } from './units/p3';
import { p4 } from './units/p4';
import { p5 } from './units/p5';
import { p6 } from './units/p6';
import { p7 } from './units/p7';
import { p8 } from './units/p8';
import { p9 } from './units/p9';
import { p10 } from './units/p10';
import { c1 } from './units/c1';
import { c2 } from './units/c2';
import { c3 } from './units/c3';
import { c4 } from './units/c4';
import { c5 } from './units/c5';
import { c6 } from './units/c6';
import { c1Exam } from './units/c1-exam';
import { m1Exam } from './units/m1-exam';
import { m2Exam } from './units/m2-exam';
import { m3Exam } from './units/m3-exam';
import { m4Exam } from './units/m4-exam';
import { m5Exam } from './units/m5-exam';
import { m6Exam } from './units/m6-exam';
import { m7Exam } from './units/m7-exam';
import { m8Exam } from './units/m8-exam';
import { m9Exam } from './units/m9-exam';
import { m10Exam } from './units/m10-exam';
import { p1Exam } from './units/p1-exam';
import { p2Exam } from './units/p2-exam';
import { p3Exam } from './units/p3-exam';
import { p4Exam } from './units/p4-exam';
import { p5Exam } from './units/p5-exam';
import { m11Exam } from './units/m11-exam';
import { m12Exam } from './units/m12-exam';
import { p6Exam } from './units/p6-exam';
import { p7Exam } from './units/p7-exam';
import { p8Exam } from './units/p8-exam';
import { p9Exam } from './units/p9-exam';
import { p10Exam } from './units/p10-exam';
import { c2Exam } from './units/c2-exam';
import { c3Exam } from './units/c3-exam';
import { c4Exam } from './units/c4-exam';
import { c5Exam } from './units/c5-exam';
import { c6Exam } from './units/c6-exam';
import { Exam, countQuestions } from './exam';
import { mathsTranslations } from './units/maths-translations';
import { chemistryTranslations, physicsTranslations } from './units/science-translations';
import { Tour, TourStep } from './tour';

type SubjectId = 'math' | 'physics' | 'chemistry';

export type LocalizedLesson = { ar: Lesson; fr?: Lesson; en?: Lesson };

function localize(ar: Lesson, translated: { fr?: Lesson; en?: Lesson } | undefined): LocalizedLesson {
    return { ar, fr: translated?.fr, en: translated?.en };
}

const lessonsBySubject: Record<SubjectId, Record<string, LocalizedLesson>> = {
    math: {
        '1': localize(m1, mathsTranslations['1']),
        '2': localize(m2, mathsTranslations['2']),
        '3': localize(m3, mathsTranslations['3']),
        '4': localize(m4, mathsTranslations['4']),
        '5': localize(m5, mathsTranslations['5']),
        '6': localize(m6, mathsTranslations['6']),
        '7': localize(m7, mathsTranslations['7']),
        '8': localize(m8, mathsTranslations['8']),
        '9': localize(m9, mathsTranslations['9']),
        '10': localize(m10, mathsTranslations['10']),
        '11': localize(m11, mathsTranslations['11']),
        '12': localize(m12, mathsTranslations['12']),
    },
    physics: {
        '1': localize(p1, physicsTranslations['1']),
        '2': localize(p2, physicsTranslations['2']),
        '3': localize(p3, physicsTranslations['3']),
        '4': localize(p4, physicsTranslations['4']),
        '5': localize(p5, physicsTranslations['5']),
        '6': localize(p6, physicsTranslations['6']),
        '7': localize(p7, physicsTranslations['7']),
        '8': localize(p8, physicsTranslations['8']),
        '9': localize(p9, physicsTranslations['9']),
        '10': localize(p10, physicsTranslations['10']),
    },
    chemistry: {
        '1': localize(c1, chemistryTranslations['1']),
        '2': localize(c2, chemistryTranslations['2']),
        '3': localize(c3, chemistryTranslations['3']),
        '4': localize(c4, chemistryTranslations['4']),
        '5': localize(c5, chemistryTranslations['5']),
        '6': localize(c6, chemistryTranslations['6']),
    },
};

export function pickLesson(lesson: LocalizedLesson, lang: Lang): { lesson: Lesson; translated: boolean } {
    if (lang === 'fr' && lesson.fr) return { lesson: lesson.fr, translated: true };
    if (lang === 'en' && lesson.en) return { lesson: lesson.en, translated: true };
    return { lesson: lesson.ar, translated: lang === 'ar' };
}

/* ---------- the unit mini exams ---------- */

/* Written for chemistry unit 1 so far. The rest of the units follow once the shape is approved. */
const examsByUnit: Record<string, { ar: Exam; fr: Exam; en: Exam }> = {
    'chemistry/1': c1Exam,
    'math/1': m1Exam,
    'math/2': m2Exam,
    'math/3': m3Exam,
    'math/4': m4Exam,
    'math/5': m5Exam,
    'math/6': m6Exam,
    'math/7': m7Exam,
    'math/8': m8Exam,
    'math/9': m9Exam,
    'math/10': m10Exam,
    'physics/1': p1Exam,
    'physics/2': p2Exam,
    'physics/3': p3Exam,
    'physics/4': p4Exam,
    'physics/5': p5Exam,
    'math/11': m11Exam,
    'math/12': m12Exam,
    'physics/6': p6Exam,
    'physics/7': p7Exam,
    'physics/8': p8Exam,
    'physics/9': p9Exam,
    'physics/10': p10Exam,
    'chemistry/2': c2Exam,
    'chemistry/3': c3Exam,
    'chemistry/4': c4Exam,
    'chemistry/5': c5Exam,
    'chemistry/6': c6Exam,
};

/* Units whose exam students see. All 28 are released. */
const RELEASED_EXAMS: string[] = [
    'math/1',
    'math/2',
    'math/3',
    'math/4',
    'math/5',
    'math/6',
    'math/7',
    'math/8',
    'math/9',
    'math/10',
    'math/11',
    'math/12',
    'physics/1',
    'physics/2',
    'physics/3',
    'physics/4',
    'physics/5',
    'physics/6',
    'physics/7',
    'physics/8',
    'physics/9',
    'physics/10',
    'chemistry/1',
    'chemistry/2',
    'chemistry/3',
    'chemistry/4',
    'chemistry/5',
    'chemistry/6',
];

function examFor(subject: SubjectId, number: string, lang: Lang): Exam | undefined {
    if (!RELEASED_EXAMS.includes(`${subject}/${number}`)) return undefined;
    return examsByUnit[`${subject}/${number}`]?.[lang];
}

/* Every released exam of a subject, for the mini exams page. */
function examEntries(subject: SubjectId, lang: Lang): ExamEntry[] {
    const list = subjects.find((entry) => entry.id === subject);
    if (!list) return [];
    const out: ExamEntry[] = [];
    list.units.forEach((unit) => {
        if (!unit.ready) return;
        const exam = examFor(subject, unit.number, lang);
        if (!exam) return;
        out.push({
            number: unit.number,
            title: unitTitle(subject, unit, lang),
            questions: countQuestions(exam),
            marks: exam.total,
        });
    });
    return out;
}

/* The teacher's preview route: #/exam/<subject>/<number>?k=<token>&lang=<lang>.
   Nothing in the student app links to it, and without the token it renders nothing. */
const EXAM_PREVIEW_TOKEN = '7c4f19ba26e58d03';

function examPreviewRoute(): { subject: SubjectId; number: string; lang?: Lang } | null {
    if (typeof window === 'undefined') return null;
    const hash = (window.location.hash || '').replace(/^#/, '');
    const [path, query] = hash.split('?');
    const match = path.replace(/\/+$/, '').match(/^\/exam\/(math|physics|chemistry)\/(\d{1,2})$/);
    if (!match) return null;
    const params = new URLSearchParams(query || '');
    if (params.get('k') !== EXAM_PREVIEW_TOKEN) return null;
    const raw = params.get('lang');
    const lang = raw === 'ar' || raw === 'fr' || raw === 'en' ? (raw as Lang) : undefined;
    return { subject: match[1] as SubjectId, number: match[2], lang };
}

const orderBySubject: Record<SubjectId, string[]> = {
    math: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
    physics: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
    chemistry: ['1', '2', '3', '4', '5', '6'],
};

const MONOGRAM: Record<Lang, Record<SubjectId, string>> = {
    ar: { math: 'ر', physics: 'ف', chemistry: 'ك' },
    fr: { math: 'M', physics: 'P', chemistry: 'C' },
    en: { math: 'M', physics: 'P', chemistry: 'C' },
};

const exerciseCount = subjects.reduce(
    (total, subject) =>
        total +
        subject.units.reduce(
            (sum, unit) => sum + (lessonsBySubject[subject.id as SubjectId][unit.number]?.ar.exercises.length ?? 0),
            0,
        ),
    0,
);

function marksPlanFor(lang: Lang, t: (key: string, vars?: Record<string, string | number>) => string): MarksSubject[] {
    return subjects.map((subject) => ({
        id: subject.id,
        name: subjectTitle(subject.id as SubjectId, t),
        units: subject.units
            .filter((unit) => unit.ready)
            .map((unit) => ({
                number: unit.number,
                label: unitTitle(subject.id as SubjectId, unit, lang),
                key: unitKey(subject.id, unit.number),
                total: lessonsBySubject[subject.id as SubjectId][unit.number]?.ar.exercises.length ?? 5,
            })),
    }));
}

type View =
    | { kind: 'home' }
    | { kind: 'subject'; id: SubjectId }
    | { kind: 'unit'; id: SubjectId; number: string }
    | { kind: 'students' }
    | { kind: 'exams'; id: SubjectId }
    | { kind: 'exam'; id: SubjectId; number: string }
    | { kind: 'marks' };

/* The hosted viewer starts on the home screen; a local render can open a deeper screen. */
function initialView(): View {
    const route =
        (globalThis as { window?: { instinctFile?: { initialRoute?: string } } }).window?.instinctFile?.initialRoute ?? '/';
    const match = route.replace(/\/+$/, '').match(/^\/(math|physics|chemistry)(?:\/(\d{1,2}))?$/);
    if (!match) return { kind: 'home' };
    const id = match[1] as SubjectId;
    if (match[2] && lessonsBySubject[id][match[2]]) return { kind: 'unit', id, number: match[2] };
    return { kind: 'subject', id };
}

function subjectTitle(id: SubjectId, t: (key: string) => string): string {
    if (id === 'math') return t('subjectMath');
    if (id === 'physics') return t('subjectPhysics');
    return t('subjectChemistry');
}

function unitTitle(subjectId: SubjectId, unit: Unit, lang: Lang): string {
    const localized = lessonsBySubject[subjectId][unit.number];
    if (localized) {
        const picked = pickLesson(localized, lang);
        if (picked.translated) return picked.lesson.title;
    }
    if (lang === 'fr' && unit.original) return unit.original;
    return unit.arabic;
}

/* ---------- unit rows ---------- */

function UnitRow({ unit, onOpen, solved, subjectId }: { unit: Unit; onOpen: () => void; solved: number; subjectId: SubjectId }) {
    const video = unitVideo(subjectId, unit.number);
    const { t, lang } = useI18n();
    const name = unitTitle(subjectId, unit, lang);
    /* the French original is the second line of an Arabic page only; French and English rows
       are already in their own language, so a French subtitle would be a foreign line to them */
    const showOriginal = lang === 'ar' && unit.original.trim() !== name.trim();
    const body = (
        <>
            <span className="app-unit-number">{unit.number}</span>
            <div className="app-unit-body">
                <div className="app-unit-name">{name}</div>
                {showOriginal && <div className="app-unit-original"><bdi>{unit.original}</bdi></div>}
                <div className="app-unit-meta">
                    <span className="app-hours">{t('hours')} <bdi dir="ltr">{unit.hours}</bdi></span>
                    <span className={unit.included ? 'app-badge is-exam' : 'app-badge'}>{unit.included ? t('badgeExam') : t('badgeOutside')}</span>
                    <span className={unit.ready ? 'app-badge is-ready' : 'app-badge is-todo'}>{unit.ready ? t('badgeReady') : t('badgeTodo')}</span>
                    {solved > 0 && <span className="app-badge is-score" dir="ltr"><F>{solved}</F> / <F>5</F></span>}
                    {video && (
                        <span className="app-unit-video" title={t('hasVideo')} aria-label={t('hasVideo')} role="img">
                            <PlayIcon size={10} />
                        </span>
                    )}
                </div>
                {unitNote(unit, lang) && <p className="app-unit-note">{unitNote(unit, lang)}</p>}
            </div>
        </>
    );

    if (!unit.ready) {
        return <div className="app-unit is-todo">{body}</div>;
    }
    return (
        <button type="button" className="app-unit is-open" onClick={onOpen} aria-label={unitTitle(subjectId, unit, lang)}>
            {body}
        </button>
    );
}

/* ---------- home ---------- */

function SubjectCard({ subject, onOpen }: { subject: Subject; onOpen: () => void }) {
    const { t, lang } = useI18n();
    const id = subject.id as SubjectId;
    const ready = subject.units.filter((unit) => unit.ready).length;

    return (
        <button type="button" className="app-subject-card" data-subject={id} onClick={onOpen}>
            <span className="app-subject-mark" aria-hidden="true">{MONOGRAM[lang][id]}</span>
            <span className="app-subject-text">
                <span className="app-subject-title">{subjectTitle(id, t)}</span>
                <span className="app-subject-meta">
                    <F>{subject.units.length}</F> {t('units')} · <F>{ready}</F> {t('ready')}
                </span>
            </span>
            <span className="app-subject-chevron" aria-hidden="true" />
        </button>
    );
}

function Home({
    student,
    onOpenSubject,
    onMarks,
    onSwitch,
    onLogout,
    onHelp,
}: {
    student: Student;
    onOpenSubject: (id: SubjectId) => void;
    onMarks: () => void;
    onSwitch: () => void;
    onLogout: () => void;
    onHelp?: () => void;
}) {
    const { t, lang, dir } = useI18n();
    const year = '2026-2027';

    return (
        <FileCard lang={lang} dir={dir}>
            <div className="app-shell">
                <StudentBar student={student} onMarks={onMarks} onSwitch={onSwitch} onLogout={onLogout} onHelp={onHelp} />

                <header className="app-hero is-compact">
                    <p className="app-hero-kicker">{t('heroKicker')}</p>
                    <h1 className="app-hero-title">
                        {/* the app name stays Arabic in every language, so it is isolated from the LTR page */}
                        <bdi dir="rtl" lang="ar">{t('heroTitle')}</bdi>
                    </h1>
                    <p className="app-hero-sub">{t('heroSub')}</p>
                </header>

                <p className="app-choose">{t('chooseSubject')}</p>
                <div className="app-subject-cards" data-tour="subjects">
                    {subjects.map((subject) => (
                        <SubjectCard
                            key={subject.id}
                            subject={subject}
                            onOpen={() => onOpenSubject(subject.id as SubjectId)}
                        />
                    ))}
                </div>

                <Closing>{t('homeClosing', { year })}</Closing>
            </div>
        </FileCard>
    );
}

/* ---------- subject page ---------- */

function SubjectPage({
    subject,
    student,
    onBack,
    onOpenUnit,
    onOpenExams,
    examCount,
    onMarks,
    onSwitch,
    onLogout,
    onHelp,
}: {
    subject: Subject;
    student: Student;
    onBack: () => void;
    onOpenUnit: (unit: Unit) => void;
    onOpenExams: () => void;
    examCount: number;
    onMarks: () => void;
    onSwitch: () => void;
    onLogout: () => void;
    onHelp?: () => void;
}) {
    const { t, lang, dir } = useI18n();
    const id = subject.id as SubjectId;
    const ready = subject.units.filter((unit) => unit.ready).length;
    const intro = id === 'physics' ? t('introPhysics') : id === 'chemistry' ? t('introChemistry') : t('introMath');
    const year = '2026-2027';

    return (
        <FileCard lang={lang} dir={dir}>
            <div className="app-shell app-subject-scope" data-subject={id}>
                <StudentBar student={student} onMarks={onMarks} onSwitch={onSwitch} onLogout={onLogout} onHelp={onHelp} />
                <nav className="app-back">
                    <button type="button" className="app-back-link" onClick={onBack}>{t('backToSubjects')}</button>
                </nav>
                <div className="app-subject-head">
                    <span className="app-subject-mark" aria-hidden="true">{MONOGRAM[lang][id]}</span>
                    <Header
                        title={subjectTitle(id, t)}
                        fact={`${subject.units.length} ${t('units')} · ${ready} ${t('ready')}`}
                        intro={intro}
                    />
                </div>
                {examCount > 0 && (
                    <Group label={t('examsGroup')} heading>
                        <p className="app-guide">{t('examsGroupGuide')}</p>
                        <button type="button" className="app-unit is-open" onClick={onOpenExams}>
                            <div className="app-unit-body">
                                <div className="app-unit-name">{t('examsTitle')}</div>
                                <div className="app-unit-meta">
                                    <span className="app-badge is-exam">{t('examsBadge', { n: examCount })}</span>
                                </div>
                            </div>
                        </button>
                    </Group>
                )}
                <Group label={t('groupUnits')} heading>
                    <p className="app-guide">{t('guideUnits')}</p>
                    <div className="app-unit-list" data-tour="units">
                        {subject.units.map((unit) => (
                            <UnitRow
                                key={unit.number}
                                subjectId={id}
                                unit={unit}
                                solved={student.units[unitKey(subject.id, unit.number)]?.solved.length ?? 0}
                                onOpen={() => onOpenUnit(unit)}
                            />
                        ))}
                    </div>
                </Group>
                <Group label={t('groupBefore')} heading>
                    <Callout title={t('subjectNoteTitle')} tone="note">
                        {t('subjectNoteBody', { exam: '2025-2026', next: '2027' })}
                    </Callout>
                </Group>
                <Closing>{t('subjectClosing', { year })}</Closing>
            </div>
        </FileCard>
    );
}

/* ---------- the app ---------- */

const LANG_KEY = 'g9.lang.v1';
const TOUR_KEY = 'g9.tour.v1';
let tourSeenThisSession = false;

function tourWasSeen(): boolean {
    if (tourSeenThisSession) return true;
    try {
        return window.localStorage.getItem(TOUR_KEY) === '1';
    } catch (error) {
        return false;
    }
}

function setTourSeen(): void {
    tourSeenThisSession = true;
    try {
        window.localStorage.setItem(TOUR_KEY, '1');
    } catch (error) {
        /* storage blocked: the in-memory flag keeps it to one showing per session */
    }
}

function loadDeviceLang(): Lang {
    try {
        const raw = window.localStorage.getItem(LANG_KEY);
        if (raw === 'ar' || raw === 'fr' || raw === 'en') return raw;
    } catch (error) {
        /* ignore */
    }
    return 'ar';
}

function ExamPreview({ route }: { route: { subject: SubjectId; number: string; lang?: Lang } }) {
    const [lang, setLangState] = useState<Lang>(route.lang ?? loadDeviceLang());
    const setLang = (next: Lang) => {
        setLangState(next);
        try {
            window.localStorage.setItem(LANG_KEY, next);
        } catch (error) {
            /* ignore */
        }
        document.documentElement.lang = next;
        document.documentElement.dir = dirOf(next);
    };

    useEffect(() => {
        document.documentElement.lang = lang;
        document.documentElement.dir = dirOf(lang);
    }, [lang]);

    const localized = lessonsBySubject[route.subject]?.[route.number];
    const exam = examsByUnit[`${route.subject}/${route.number}`]?.[lang];
    const picked = localized ? pickLesson(localized, lang) : undefined;

    if (!localized || !exam || !picked) {
        return (
            <FileCard lang={lang} dir={dirOf(lang)}>
                <div className="app-shell">
                    <p className="app-guide">Not found.</p>
                </div>
            </FileCard>
        );
    }

    return (
        <LangProvider lang={lang} onChange={setLang}>
            <LessonPage
                key={`preview-${route.subject}-${route.number}-${lang}`}
                lesson={picked.lesson}
                translated={picked.translated}
                subjectId={route.subject}
                solved={[]}
                onSolve={() => {}}
                exam={exam}
                studentBar={
                    <div className="app-exam-banner">
                        <span className="app-exam-banner-text">{translate(lang, 'examPreviewBanner')}</span>
                        <LangSwitch lang={lang} onChange={setLang} />
                    </div>
                }
                onBack={() => {
                    window.location.href = window.location.pathname + window.location.search;
                }}
            />
        </LangProvider>
    );
}

export function App() {
    const [lang, setLangState] = useState<Lang>(loadDeviceLang);

    const setLang = (next: Lang) => {
        setLangState(next);
        try {
            window.localStorage.setItem(LANG_KEY, next);
        } catch (error) {
            /* ignore */
        }
        document.documentElement.lang = next;
        document.documentElement.dir = dirOf(next);
    };

    useEffect(() => {
        document.documentElement.lang = lang;
        document.documentElement.dir = dirOf(lang);
    }, [lang]);

    const preview = examPreviewRoute();
    if (preview) return <ExamPreview route={preview} />;

    return (
        <LangProvider lang={lang} onChange={setLang}>
            <Gate lang={lang} onLangChange={setLang}>
                {(account, extra) => <AppShell student={account} onLogout={extra.onLogout} lang={lang} setLang={setLang} />}
            </Gate>
        </LangProvider>
    );
}

function AppShell({
    student: account,
    onLogout,
    lang,
    setLang,
}: {
    student: GateStudent;
    onLogout: () => void;
    lang: Lang;
    setLang: (lang: Lang) => void;
}) {
    /* Read before the first useState: its initialiser calls tt(), and reading a const
       before its declaration throws. A viewer that blocks storage takes that path. */
    const { t: tt } = useI18n();
    /* A viewer that blocks storage still gets a session-only student instead of a name screen it cannot remember. */
    const [store, setStore] = useState<Store>(() => {
        const loaded = loadStore();
        if (account && account.id !== 'local') {
            const next = ensureProfile(loaded, account.id, account.name || tt('defaultStudentName'));
            saveStore(next);
            return next;
        }
        if (!storageWorks() && loaded.students.length === 0) return addStudent(emptyStore(), tt('guestName'));
        return loaded;
    });
    const [view, setView] = useState<View>(initialView);
    const student = activeStudent(store);

    /* the chosen language is remembered on the student's own record */
    useEffect(() => {
        if (!student || student.lang === lang) return;
        saveStore({
            ...store,
            students: store.students.map((entry) => (entry.id === student.id ? { ...entry, lang } : entry)),
        });
        setStore((current) => ({
            ...current,
            students: current.students.map((entry) => (entry.id === student.id ? { ...entry, lang } : entry)),
        }));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [lang, student?.id]);

    /* the student's own language wins when their file carries one */
    useEffect(() => {
        const saved = student?.lang;
        if (saved && saved !== lang) setLang(saved);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [student?.id]);

    const commit = (next: Store) => {
        setStore(next);
        saveStore(next);
    };

    const openUnit = (id: SubjectId, number: string) => {
        setView({ kind: 'unit', id, number });
        if (student) commit(markOpened(store, student.id, unitKey(id, number)));
    };

    /* ---------- the first-visit tour and the help button ---------- */

    const [tourStep, setTourStep] = useState<number | null>(null);

    const tourSteps: TourStep[] = [
        { title: tt('tour1Title'), body: tt('tour1Body'), targets: ['[data-tour="subjects"]'] },
        { title: tt('tour2Title'), body: tt('tour2Body'), targets: ['[data-tour="units"] .app-unit:first-child'] },
        { title: tt('tour3Title'), body: tt('tour3Body'), targets: ['[data-tour="sections"]'] },
        { title: tt('tour4Title'), body: tt('tour4Body'), targets: ['[data-tour="exercise"]', '[data-tour="progress"]'] },
    ];

    const tourDone = () => {
        setTourSeen();
        setTourStep(null);
    };

    const tourNext = () => {
        if (tourStep === null) return;
        if (tourStep === 0) {
            setView({ kind: 'subject', id: 'math' });
            setTourStep(1);
            return;
        }
        if (tourStep === 1) {
            openUnit('math', '1');
            setTourStep(2);
            return;
        }
        if (tourStep === 2) {
            setTourStep(3);
            return;
        }
        tourDone();
    };

    const openHelp = () => {
        setView({ kind: 'home' });
        setTourStep(0);
    };

    /* first visit on this device: run the tour once, right after sign-in */
    useEffect(() => {
        if (tourWasSeen()) return;
        const timer = window.setTimeout(() => setTourStep((current) => (current === null ? 0 : current)), 500);
        return () => window.clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const overlay =
        tourStep !== null ? (
            <Tour steps={tourSteps} index={tourStep} onNext={tourNext} onSkip={tourDone} />
        ) : null;
    const shell = (content: React.ReactNode) => (
        <>
            {content}
            {overlay}
            <UpdateBar />
        </>
    );

    if (!student) {
        return (
            <NameScreen
                onStart={(name) => {
                    const next = addStudent(store.students.length ? store : emptyStore(), name);
                    commit(next);
                }}
            />
        );
    }

    const bar = { onMarks: () => setView({ kind: 'marks' }), onSwitch: () => setView({ kind: 'students' }), onLogout };

    if (view.kind === 'students') {
        return shell(
            <StudentsScreen
                store={store}
                onSwitch={(id) => {
                    commit(switchStudent(store, id));
                    setView({ kind: 'home' });
                }}
                onAdd={(name) => {
                    commit(addStudent(store, name));
                    setView({ kind: 'home' });
                }}
                onRemove={(id) => commit(removeStudent(store, id))}
                onLogout={onLogout}
                onBack={() => setView({ kind: 'home' })}
            />,
        );
    }

    if (view.kind === 'marks') {
        return shell(
            <MarksScreen
                student={student}
                plan={marksPlanFor(lang, tt)}
                onOpenUnit={(subjectId, number) => openUnit(subjectId as SubjectId, number)}
                onBack={() => setView({ kind: 'home' })}
            />,
        );
    }

    if (view.kind === 'exams') {
        const subject = subjects.find((entry) => entry.id === view.id) ?? subjects[0];
        const entries = examEntries(view.id, lang);
        return shell(
            <ExamsScreen
                subjectName={subjectTitle(view.id, tt)}
                entries={entries}
                scores={readScores()}
                onOpen={(number) => setView({ kind: 'exam', id: view.id, number })}
                onBack={() => setView({ kind: 'subject', id: view.id })}
            />,
        );
    }

    if (view.kind === 'exam') {
        const exam = examFor(view.id, view.number, lang);
        const localized = lessonsBySubject[view.id][view.number];
        const title = localized ? pickLesson(localized, lang).lesson.title : '';
        if (exam) {
            return shell(
                <ExamRun
                    title={title}
                    exam={exam}
                    scoreKey={`${view.id}/${view.number}`}
                    onBack={() => setView({ kind: 'exams', id: view.id })}
                />,
            );
        }
        return shell(
            <ExamsScreen
                subjectName={subjectTitle(view.id, tt)}
                entries={examEntries(view.id, lang)}
                scores={readScores()}
                onOpen={(number) => setView({ kind: 'exam', id: view.id, number })}
                onBack={() => setView({ kind: 'subject', id: view.id })}
            />,
        );
    }

    if (view.kind === 'unit') {
        const localized = lessonsBySubject[view.id][view.number];
        const picked = pickLesson(localized, lang);
        const order = orderBySubject[view.id];
        const position = order.indexOf(view.number);
        const nextNumber = position >= 0 && position + 1 < order.length ? order[position + 1] : undefined;
        const nextLocalized = nextNumber ? lessonsBySubject[view.id][nextNumber] : undefined;
        const key = unitKey(view.id, view.number);
        return shell(
            <LessonPage
                key={`${view.id}-${view.number}-${lang}`}
                lesson={picked.lesson}
                translated={picked.translated}
                subjectId={view.id}
                videoUrl={unitVideo(view.id, view.number)}
                videoFiles={unitVideoSources(view.id, view.number, lang)}
                exam={examFor(view.id, view.number, lang)}
                solved={student.units[key]?.solved ?? []}
                onSolve={(n) => commit(markSolved(store, student.id, key, n))}
                saved={storageWorks()}
                studentBar={<StudentBar student={student} onMarks={bar.onMarks} onSwitch={bar.onSwitch} onLogout={onLogout} onHelp={openHelp} />}
                onBack={() => setView({ kind: 'subject', id: view.id })}
                onNext={nextNumber ? () => openUnit(view.id, nextNumber) : undefined}
                nextLabel={nextLocalized ? pickLesson(nextLocalized, lang).lesson.title : undefined}
            />,
        );
    }

    if (view.kind === 'subject') {
        const subject = subjects.find((entry) => entry.id === view.id) ?? subjects[0];
        return shell(
            <SubjectPage
                subject={subject}
                student={student}
                onBack={() => setView({ kind: 'home' })}
                onOpenUnit={(unit) => {
                    if (unit.ready) openUnit(view.id, unit.number);
                }}
                onOpenExams={() => setView({ kind: 'exams', id: view.id })}
                examCount={examEntries(view.id, lang).length}
                onMarks={bar.onMarks}
                onSwitch={bar.onSwitch}
                onLogout={onLogout}
                onHelp={openHelp}
            />,
        );
    }

    return shell(
        <Home
            student={student}
            onOpenSubject={(id) => setView({ kind: 'subject', id })}
            onMarks={bar.onMarks}
            onSwitch={bar.onSwitch}
            onLogout={onLogout}
            onHelp={openHelp}
        />,
    );
}
