import React, { useEffect, useState } from 'react';
import { Callout, Closing, FileButton, FileCard, Group, Header, NumberedList, TextField } from '@instinct/files';
import { Lang, useI18n } from './i18n';
import { Exam, ExamBlock } from './exam';

/* ---------- helpers ---------- */

export function F({ children, ltr = false }: { children: React.ReactNode; ltr?: boolean }) {
    return <bdi className="app-f" dir={ltr ? 'ltr' : undefined}>{children}</bdi>;
}

const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';

export function norm(raw: string): string {
    let s = raw.trim();
    s = s.replace(/[٠-٩]/g, (d) => String(AR_DIGITS.indexOf(d)));
    s = s.replace(/[۰-۹]/g, (d) => String(FA_DIGITS.indexOf(d)));
    s = s.replace(/[\u064B-\u0652\u0670\u0640]/g, '');
    /* French and English answers are compared without their accents, so "deuxieme" and "deuxième" match */
    s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    s = s.replace(/['’]/g, '');
    s = s.replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
    s = s.replace(/[−–—]/g, '-');
    s = s.replace(/٫/g, '.').replace(/,/g, '.');
    s = s.replace(/×/g, 'x').replace(/²/g, '^2').replace(/³/g, '^3');
    s = s.replace(/\s+/g, '');
    s = s.replace(/[.؟?]+$/g, '');
    s = s.replace(/^=+/, '');
    return s.toLowerCase();
}

function toNumber(s: string): number | null {
    const fraction = s.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
    if (fraction) {
        const denominator = Number(fraction[2]);
        return denominator === 0 ? null : Number(fraction[1]) / denominator;
    }
    if (/^-?\d+(?:\.\d+)?$/.test(s)) return Number(s);
    return null;
}

export type Exercise = {
    n: number;
    prompt: React.ReactNode;
    hint: React.ReactNode;
    answer: React.ReactNode;
    accept: string[];
    target?: string;
    closeMessage?: React.ReactNode;
};

export function judge(exercise: Exercise, raw: string): 'right' | 'close' | 'wrong' {
    const typed = norm(raw);
    if (!typed) return 'wrong';
    if (exercise.accept.some((entry) => norm(entry) === typed)) return 'right';
    const wanted = exercise.target ? toNumber(norm(exercise.target)) : null;
    const got = toNumber(typed);
    if (wanted !== null && got !== null && Math.abs(got - wanted) < 1e-6) {
        return exercise.closeMessage ? 'close' : 'right';
    }
    return 'wrong';
}

/* ---------- lesson shapes ---------- */

export type Lesson = {
    title: string;
    fact: string;
    intro: string;
    /* الشرح: four or five short plain-language lines, the idea before any terms */
    explain?: React.ReactNode[];
    /* رسومات توضيحية تُعرض بعد أسطر الشرح: المفتاح هو رقم السطر */
    figures?: Record<number, React.ReactNode>;
    terms: { name: string; sym?: string; def: React.ReactNode }[];
    rules: React.ReactNode[];
    /* خطأ شائع: the mistake students make on this idea, and the fix */
    mistake?: { wrong: React.ReactNode; fix: React.ReactNode };
    example: { prompt: React.ReactNode; steps: React.ReactNode[] };
    exercises: Exercise[];
    examLead: React.ReactNode;
    examIncluded: boolean;
    subjectName?: string;
    examDuration?: string;
    caveat?: React.ReactNode;
    /* the unit's school-style mini exam; shown only when it is released */
    exam?: Exam;
};

/* ---------- pieces ---------- */

/* The player tries the student's language first and drops to the next source if that file is
   not there yet, so a unit with only an Arabic video still plays, with no error and no empty box. */
function VideoSlot({ sources, label }: { sources: string[]; label: string }) {
    const key = sources.join('|');
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        setAttempt(0);
    }, [key]);

    const index = Math.min(attempt, sources.length - 1);
    return (
        <div className="app-video-slot">
            <video
                key={sources[index]}
                className="app-video-player"
                src={sources[index]}
                controls
                playsInline
                preload="metadata"
                aria-label={label}
                onError={() => setAttempt((current) => (current + 1 < sources.length ? current + 1 : current))}
            />
        </div>
    );
}

function ExerciseCard({
    exercise,
    solved,
    onSolved,
    contentDir,
    tour,
}: {
    exercise: Exercise;
    solved: boolean;
    onSolved: () => void;
    contentDir?: 'rtl';
    tour?: boolean;
}) {
    const { t } = useI18n();
    const [value, setValue] = useState('');
    const [verdict, setVerdict] = useState<null | 'right' | 'close' | 'wrong'>(null);
    const [hintOpen, setHintOpen] = useState(false);
    const [answerOpen, setAnswerOpen] = useState(false);

    const check = () => {
        if (solved) return;
        const result = judge(exercise, value);
        setVerdict(result);
        if (result === 'right') onSolved();
    };

    return (
        <div className="app-ex" data-tour={tour ? 'exercise' : undefined}>
            <p className="app-ex-head"><span className="app-ex-n">{t('exerciseN', { n: exercise.n })}</span></p>
            <p className="app-ex-prompt" dir={contentDir}>{exercise.prompt}</p>
            <div className="app-field">
                <TextField
                    label={t('answerLabel')}
                    value={value}
                    onChange={(next: string) => {
                        setValue(next);
                        if (verdict === 'wrong' || verdict === 'close') setVerdict(null);
                    }}
                    onKeyDown={(event: React.KeyboardEvent<HTMLInputElement>) => {
                        if (event.key === 'Enter') {
                            event.preventDefault();
                            check();
                        }
                    }}
                    disabled={solved}
                    autoComplete="off"
                    spellCheck={false}
                    inputMode="text"
                />
            </div>
            <div className="app-actions">
                {!solved && <FileButton variant="primary" compact onClick={check}>{t('check')}</FileButton>}
                {solved && <span className="app-done">{t('done')}</span>}
                <FileButton variant="ghost" compact onClick={() => setHintOpen((open) => !open)}>
                    {hintOpen ? t('hideHint') : t('hint')}
                </FileButton>
                <FileButton variant="ghost" compact onClick={() => setAnswerOpen((open) => !open)}>
                    {answerOpen ? t('hideAnswer') : t('answer')}
                </FileButton>
            </div>
            {verdict === 'right' && <p className="app-feedback" data-verdict="right" role="status">{t('feedbackRight')}</p>}
            {verdict === 'wrong' && <p className="app-feedback" data-verdict="wrong" role="status">{t('feedbackWrong')}</p>}
            {verdict === 'close' && <p className="app-feedback" data-verdict="close" role="status">{exercise.closeMessage}</p>}
            {hintOpen && <p className="app-hint" dir={contentDir}>{exercise.hint}</p>}
            {answerOpen && <div className="app-answer"><p dir={contentDir}>{exercise.answer}</p></div>}
        </div>
    );
}

/* ---------- the unit page ---------- */

export function PlayIcon({ size = 16 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            <path d="M5 3.2v9.6c0 .5.55.8.97.53l7.1-4.8a.63.63 0 0 0 0-1.06l-7.1-4.8A.63.63 0 0 0 5 3.2Z" fill="currentColor" />
        </svg>
    );
}


export function LessonPage({
    lesson,
    subjectId,
    solved,
    onSolve,
    saved,
    translated,
    studentBar,
    onBack,
    onNext,
    nextLabel,
    videoUrl,
    videoFiles,
    exam,
}: {
    lesson: Lesson;
    subjectId?: string;
    videoUrl?: string;
    videoFiles?: string[];
    exam?: Exam;
    solved: number[];
    onSolve: (n: number) => void;
    saved?: boolean;
    translated?: boolean;
    studentBar?: React.ReactNode;
    onBack: () => void;
    onNext?: () => void;
    nextLabel?: string;
}) {
    const { t, lang, dir } = useI18n();
    const [stepsShown, setStepsShown] = useState(1);

    const progress = Math.round((solved.length / lesson.exercises.length) * 100);
    const isChapterSubject = subjectId === 'physics' || subjectId === 'chemistry';
    const subjectLabel =
        subjectId === 'physics' ? t('subjectPhysics') : subjectId === 'chemistry' ? t('subjectChemistry') : t('subjectMath');
    const examDuration =
        lang === 'ar'
            ? lesson.examDuration ?? t('twoHours')
            : subjectId === 'physics'
              ? t('examDurationPhysics')
              : subjectId === 'chemistry'
                ? t('examDurationChemistry')
                : t('examDurationMath');
    const showNotice = lang !== 'ar' && !translated;
    /* A unit that has no French or English yet is shown in Arabic inside an LTR page,
       so its own text has to carry the Arabic direction and alignment. */
    const arDir: { dir?: 'rtl' } = showNotice ? { dir: 'rtl' } : {};

    return (
        <FileCard lang={lang} dir={dir}>
            <div className="app-shell app-subject-scope" data-subject={subjectId}>
            {studentBar}
            <nav className="app-back">
                <button type="button" className="app-back-link" onClick={onBack}>{t('backToSubjects')}</button>
            </nav>

            <div {...arDir}>
                <Header title={lesson.title} fact={lesson.fact} intro={lesson.intro} />
            </div>

            {videoFiles && videoFiles.length > 0 && (
                <VideoSlot sources={videoFiles} label={t('lessonVideo')} />
            )}

            {videoUrl && (
                <a
                    className="app-video"
                    href={videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <span className="app-video-icon" aria-hidden="true"><PlayIcon size={13} /></span>
                    <span className="app-video-label">{t('watchVideo')}</span>
                </a>
            )}

            {showNotice && (
                <Callout title={t('notTranslatedTitle')} tone="note">
                    {t('notTranslatedBody')}
                </Callout>
            )}

            <div className="app-progress" data-tour="progress">
                <div className="app-progress-row">
                    <span className="app-progress-label">{t('progressLabel')}</span>
                    <span className="app-progress-count">
                        
                        {t('exercisesCount', { n: solved.length, m: lesson.exercises.length })}
                    </span>
                </div>
                <div
                    className="app-progress-track"
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={lesson.exercises.length}
                    aria-valuenow={solved.length}
                    aria-label={t('progressLabel')}
                >
                    <div className="app-progress-fill" style={{ width: `${progress}%` }} />
                </div>
                <p className="app-progress-note">
                    {solved.length === lesson.exercises.length
                        ? t('lessonComplete')
                        : saved
                          ? t('lessonSaved')
                          : t('lessonSession')}
                </p>
            </div>

            {lesson.explain && lesson.explain.length > 0 && (
                <div data-tour="sections">
                <Group label={t('groupExplain')} heading>
                    <p className="app-guide">{t('guideExplain')}</p>
                    <div className="app-explain" {...arDir}>
                        {lesson.explain.map((line, index) => (
                            <React.Fragment key={index}>
                                <p className="app-explain-line">{line}</p>
                                {lesson.figures?.[index] && <div className="app-figure">{lesson.figures[index]}</div>}
                            </React.Fragment>
                        ))}
                    </div>
                </Group>
                </div>
            )}

            <Group label={t('groupTerms')} heading>
                <dl className="app-terms" {...arDir}>
                    {lesson.terms.map((term) => (
                        <div className="app-term" key={term.name}>
                            <dt className="app-term-head">
                                <span className="app-term-name">{term.name}</span>
                                {term.sym && <span className="app-sym">{term.sym}</span>}
                            </dt>
                            <dd className="app-def">{term.def}</dd>
                        </div>
                    ))}
                </dl>
            </Group>

            <Group label={t('groupRules')} heading>
                <div {...arDir}>
                    <NumberedList items={lesson.rules as unknown as string[]} />
                </div>
            </Group>

            <Group label={t('groupExample')} heading>
                <p className="app-ex-prompt" {...arDir}>{lesson.example.prompt}</p>
                <div className="app-steps">
                    {lesson.example.steps.slice(0, stepsShown).map((step, index) => (
                        <div className="app-step" key={index}>
                            <span className="app-step-n">{index + 1}</span>
                            <span className="app-step-body" {...arDir}>{step}</span>
                        </div>
                    ))}
                </div>
                <div className="app-actions">
                    {stepsShown < lesson.example.steps.length ? (
                        <FileButton variant="secondary" compact onClick={() => setStepsShown((shown) => shown + 1)}>
                            {t('nextStep')}
                        </FileButton>
                    ) : (
                        <FileButton variant="ghost" compact onClick={() => setStepsShown(1)}>
                            {t('restartExample')}
                        </FileButton>
                    )}
                    <span className="app-step-count">
                        
                        {t('stepCount', { n: stepsShown, m: lesson.example.steps.length })}
                    </span>
                </div>
            </Group>

            {lesson.mistake && (
                <Group label={t('groupMistake')} heading>
                    <div className="app-mistake">
                        <div className="app-mistake-row is-wrong">
                            <span className="app-mistake-tag">{t('mistakeWrong')}</span>
                            <span className="app-mistake-body" {...arDir}>{lesson.mistake.wrong}</span>
                        </div>
                        <div className="app-mistake-row is-fix">
                            <span className="app-mistake-tag">{t('mistakeFix')}</span>
                            <span className="app-mistake-body" {...arDir}>{lesson.mistake.fix}</span>
                        </div>
                    </div>
                </Group>
            )}

            <Group label={t('groupExercises')} heading>
                <p className="app-guide">{t('guideExercises')}</p>
                {lesson.exercises.map((exercise, position) => (
                    <ExerciseCard
                        key={exercise.n}
                        exercise={exercise}
                        solved={solved.includes(exercise.n)}
                        onSolved={() => onSolve(exercise.n)}
                        contentDir={showNotice ? 'rtl' : undefined}
                        tour={position === 0}
                    />
                ))}
            </Group>

            {exam && (
                <Group label={t('groupExamSmall')} heading>
                    <ExamBlock exam={exam} />
                </Group>
            )}

            <Group label={t('groupExam')} heading>
                <Callout
                    title={
                        isChapterSubject
                            ? lesson.examIncluded
                                ? t('examInChapter')
                                : t('examOutChapter')
                            : lesson.examIncluded
                              ? t('examInUnit')
                              : t('examOutUnit')
                    }
                    tone="note"
                >
                    
                    {t('examNote', {
                        next: '2027',
                        subject: subjectLabel,
                        duration: examDuration,
                        year: '2026',
                    })}
                </Callout>
            </Group>

            {onNext && nextLabel && (
                <nav className="app-next">
                    <button type="button" className="app-next-link" onClick={onNext}>
                        <span className="app-next-label">{t('nextUnit')}</span>
                        <span className="app-next-name">{nextLabel}</span>
                    </button>
                </nav>
            )}

            <Closing>
                {t('lessonClosing', { year: '2026-2027' })}
                {lang !== 'ar' && translated && <> {t('translatedNote')}</>}
                {lesson.caveat && <span {...arDir}> {lesson.caveat}</span>}
            </Closing>
            </div>
        </FileCard>
    );
}
