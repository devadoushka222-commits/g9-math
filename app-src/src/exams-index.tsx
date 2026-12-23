import React from 'react';
import { Closing, FileCard, Group, Header } from '@instinct/files';
import { Exam, ExamBlock } from './exam';
import { useI18n } from './i18n';

/* ---------- the mini exams section ---------- */

const SCORE_KEY = 'g9.examScores.v1';

export type ExamScores = Record<string, number>;

export function readScores(): ExamScores {
    try {
        const raw = window.localStorage.getItem(SCORE_KEY);
        if (!raw) return {};
        const parsed = JSON.parse(raw) as ExamScores;
        if (!parsed || typeof parsed !== 'object') return {};
        return parsed;
    } catch (error) {
        return {};
    }
}

export function writeScore(key: string, earned: number): void {
    try {
        const all = readScores();
        const best = Math.max(all[key] ?? 0, Math.round(earned * 100) / 100);
        all[key] = best;
        window.localStorage.setItem(SCORE_KEY, JSON.stringify(all));
    } catch (error) {
        /* storage blocked: the score simply is not kept */
    }
}

export type ExamEntry = { number: string; title: string; questions: number; marks: number };

function ScoreLine({ score }: { score: number | undefined }) {
    const { t } = useI18n();
    if (score === undefined) return <span className="app-badge">{t('examsNotTried')}</span>;
    return (
        <span className="app-badge is-score" dir="ltr">
            {score} / 20
        </span>
    );
}

export function ExamsScreen({
    subjectName,
    entries,
    scores,
    onOpen,
    onBack,
}: {
    subjectName: string;
    entries: ExamEntry[];
    scores: ExamScores;
    onOpen: (number: string) => void;
    onBack: () => void;
}) {
    const { t, lang, dir } = useI18n();
    return (
        <FileCard lang={lang} dir={dir}>
            <div className="app-shell">
                <nav className="app-back">
                    <button type="button" className="app-back-link" onClick={onBack}>
                        {t('examsBack')}
                    </button>
                </nav>
                <Header title={t('examsTitle')} fact={subjectName} intro={t('examsIntro')} />
                <Group label={t('examsList')} heading>
                    <div className="app-unit-list">
                        {entries.map((entry) => (
                            <button
                                key={entry.number}
                                type="button"
                                className="app-unit is-open"
                                onClick={() => onOpen(entry.number)}
                            >
                                <span className="app-unit-number">{entry.number}</span>
                                <div className="app-unit-body">
                                    <div className="app-unit-name">{entry.title}</div>
                                    <div className="app-unit-meta">
                                        <span className="app-badge">
                                            {t('examsQuestions', { n: entry.questions })}
                                        </span>
                                        <span className="app-badge is-exam">
                                            {t('examsMarks', { n: entry.marks })}
                                        </span>
                                        <ScoreLine score={scores[entry.number]} />
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                </Group>
                <Closing>{t('examsClosing')}</Closing>
            </div>
        </FileCard>
    );
}

export function ExamRun({
    title,
    exam,
    scoreKey,
    onBack,
}: {
    title: string;
    exam: Exam;
    scoreKey: string;
    onBack: () => void;
}) {
    const { t, lang, dir } = useI18n();
    return (
        <FileCard lang={lang} dir={dir}>
            <div className="app-shell">
                <nav className="app-back">
                    <button type="button" className="app-back-link" onClick={onBack}>
                        {t('examsBackToExams')}
                    </button>
                </nav>
                <Header title={title} fact={t('examsTitle')} intro={t('examsRunIntro')} />
                <ExamBlock exam={exam} onScored={(earned) => writeScore(scoreKey, earned)} />
            </div>
        </FileCard>
    );
}
