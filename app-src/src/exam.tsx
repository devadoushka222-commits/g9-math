import React, { useState } from 'react';
import { FileButton } from '@instinct/files';
import { F, norm } from './lesson';
import { useI18n } from './i18n';

/* A small school-style exam at the end of a unit: marked parts, a table to complete,
   a justification, and one correction pass at the end. It is deliberately not the
   exercises: no hints, no per-box checking, and a mark out of 20 at the end. */

export type ExamField = {
    id: string;
    label?: string;
    accept: string[];
    target?: string;
    marks: number;
    answer: React.ReactNode;
};

export type ExamQuestion = { prompt: React.ReactNode; fields: ExamField[] };

export type ExamTable = { head: string[]; rows: (string | ExamField)[][] };

export type ExamSection = {
    n: number;
    title: string;
    marks: number;
    lead?: React.ReactNode;
    questions?: ExamQuestion[];
    table?: ExamTable;
};

export type Exam = {
    title: string;
    fact: string;
    intro: string;
    duration: string;
    total: number;
    sections: ExamSection[];
    closing?: React.ReactNode;
};

function isField(cell: string | ExamField): cell is ExamField {
    return typeof cell !== 'string';
}

function fieldsOf(exam: Exam): ExamField[] {
    const out: ExamField[] = [];
    exam.sections.forEach((section) => {
        section.questions?.forEach((question) => out.push(...question.fields));
        section.table?.rows.forEach((row) => row.forEach((cell) => { if (isField(cell)) out.push(cell); }));
    });
    return out;
}

type Verdict = 'right' | 'review' | 'wrong';

/* Numeric answers are marked exactly. An open answer is marked by its key words: if the student
   hits the idea it earns the marks; if not, it is not counted as lost, only sent back to the model
   answer. */
function verdictOf(field: ExamField, raw: string): Verdict {
    const typed = norm(raw);
    if (!typed) return 'wrong';
    if (field.accept.some((entry) => norm(entry) === typed)) return 'right';
    if (field.target) {
        const wanted = Number(norm(field.target));
        const got = Number(typed);
        if (Number.isFinite(wanted) && Number.isFinite(got) && Math.abs(got - wanted) < 1e-6) return 'right';
        return 'wrong';
    }
    const keys = field.accept.map((entry) => norm(entry)).filter((entry) => entry.length > 1);
    if (keys.some((key) => typed.indexOf(key) >= 0)) return 'right';
    return 'review';
}

function correct(field: ExamField, raw: string): boolean {
    return verdictOf(field, raw) === 'right';
}

function ExamInput({
    field,
    value,
    onChange,
    locked,
    verdict,
}: {
    field: ExamField;
    value: string;
    onChange: (next: string) => void;
    locked: boolean;
    verdict?: Verdict;
}) {
    const state = verdict === undefined ? '' : verdict === 'right' ? ' is-right' : verdict === 'review' ? ' is-review' : ' is-wrong';
    return (
        <span className={'app-exam-input-wrap' + state}>
            <input
                className="app-exam-input"
                type="text"
                dir="ltr"
                autoComplete="off"
                spellCheck={false}
                aria-label={field.label ?? 'answer'}
                value={value}
                disabled={locked}
                onChange={(event) => onChange(event.target.value)}
            />
            {verdict !== undefined && (
                <span className="app-exam-tick" aria-hidden="true">{verdict === 'right' ? '✓' : verdict === 'review' ? '≈' : '✗'}</span>
            )}
        </span>
    );
}

export function countQuestions(exam: Exam): number {
    return fieldsOf(exam).length;
}

export function ExamBlock({ exam, onScored }: { exam: Exam; onScored?: (earned: number) => void }) {
    const { t, lang } = useI18n();
    const [answers, setAnswers] = useState<Record<string, string>>({});
    const [checked, setChecked] = useState(false);
    const all = fieldsOf(exam);
    const round = (value: number) => Math.round(value * 100) / 100;
    const marksFor = (fields: ExamField[]) => {
        let score = 0;
        let counted = 0;
        let review = 0;
        fields.forEach((field) => {
            const verdict = verdictOf(field, answers[field.id] ?? '');
            if (verdict === 'review') {
                review += 1;
                return;
            }
            counted += field.marks;
            if (verdict === 'right') score += field.marks;
        });
        return { score: round(score), counted: round(counted), review };
    };
    const total = marksFor(all);
    const earned = total.score;
    const counted = total.counted;
    const reviewCount = total.review;
    const sectionScore = (section: ExamSection) => {
        const fields = [
            ...(section.questions ?? []).flatMap((question) => question.fields),
            ...(section.table?.rows ?? []).flatMap((row) => row.filter(isField) as ExamField[]),
        ];
        return marksFor(fields);
    };
    const band = earned >= 17 ? t('examBandHigh') : earned >= 12 ? t('examBandMid') : earned >= 8 ? t('examBandLow') : t('examBandWeak');

    return (
        <div className="app-exam">
            <div className="app-exam-head">
                <p className="app-exam-title">{exam.title}</p>
                <p className="app-exam-fact">{exam.fact}</p>
                <p className="app-exam-duration">{t('examDurationLabel')}: {exam.duration}</p>
            </div>
            <p className="app-guide">{exam.intro}</p>

            {exam.sections.map((section) => (
                <div className="app-exam-section" key={section.n}>
                    <div className="app-exam-section-head">
                        <span className="app-exam-section-title">{section.title}</span>
                        <span className="app-exam-marks">{t('examMarks', { n: section.marks })}</span>
                    </div>
                    {section.lead && <p className="app-exam-lead">{section.lead}</p>}

                    {section.table && (
                        <div className="app-exam-table-wrap">
                            <table className="app-exam-table">
                                <thead>
                                    <tr>
                                        {section.table.head.map((head, index) => (
                                            <th key={index}>{head}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {section.table.rows.map((row, rowIndex) => (
                                        <tr key={rowIndex}>
                                            {row.map((cell, cellIndex) =>
                                                isField(cell) ? (
                                                    <td key={cellIndex}>
                                                        <ExamInput
                                                            field={cell}
                                                            value={answers[cell.id] ?? ''}
                                                            locked={checked}
                                                            verdict={checked ? verdictOf(cell, answers[cell.id] ?? '') : undefined}
                                                            onChange={(next) => setAnswers((current) => ({ ...current, [cell.id]: next }))}
                                                        />
                                                    </td>
                                                ) : (
                                                    <td key={cellIndex} className="app-exam-cell-fixed"><bdi>{cell}</bdi></td>
                                                ),
                                            )}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {section.questions?.map((question, index) => (
                        <div className="app-exam-q" key={index}>
                            <p className="app-exam-q-prompt">{question.prompt}</p>
                            <div className="app-exam-q-fields">
                                {question.fields.map((field) => (
                                    <label className="app-exam-field" key={field.id}>
                                        {field.label && <span className="app-exam-field-label">{field.label}</span>}
                                        <ExamInput
                                            field={field}
                                            value={answers[field.id] ?? ''}
                                            locked={checked}
                                            verdict={checked ? verdictOf(field, answers[field.id] ?? '') : undefined}
                                            onChange={(next) => setAnswers((current) => ({ ...current, [field.id]: next }))}
                                        />
                                        <span className="app-exam-field-marks">{t('examMarksShort', { n: field.marks })}</span>
                                        {checked && verdictOf(field, answers[field.id] ?? '') === 'review' && (
                                            <span className="app-exam-review-note">{t('examReviewNote')}</span>
                                        )}
                                    </label>
                                ))}
                            </div>
                        </div>
                    ))}

                    {checked && (
                        <p className="app-exam-section-score">
                            {t('examSectionScore', { n: sectionScore(section).score, m: sectionScore(section).counted })}
                        </p>
                    )}
                </div>
            ))}

            <div className="app-actions app-exam-actions">
                {!checked ? (
                    <FileButton
                        variant="primary"
                        onClick={() => {
                            setChecked(true);
                            if (onScored) onScored(earned);
                        }}
                    >
                        {t('examCorrect')}
                    </FileButton>
                ) : (
                    <>
                        <FileButton
                            variant="secondary"
                            onClick={() => {
                                setAnswers({});
                                setChecked(false);
                            }}
                        >
                            {t('examAgain')}
                        </FileButton>
                    </>
                )}
            </div>

            {checked && (
                <div className="app-exam-result" role="status">
                    <p className="app-exam-total">
                        {t('examTotal', { n: round(earned), m: round(counted) })}
                    </p>
                    {reviewCount > 0 && (
                        <p className="app-exam-review-line">{t('examReviewLine', { n: reviewCount })}</p>
                    )}
                    <p className="app-exam-band">{band}</p>
                    <p className="app-exam-model-title">{t('examModelTitle')}</p>
                    <ol className="app-exam-model">
                        {all.map((field) => (
                            <li key={field.id} className={'is-' + verdictOf(field, answers[field.id] ?? '')}>
                                <span className="app-exam-model-marks">{t('examMarksShort', { n: field.marks })}</span>
                                <span className="app-exam-model-body">{field.answer}</span>
                            </li>
                        ))}
                    </ol>
                </div>
            )}

            {exam.closing && <p className="app-exam-closing">{exam.closing}</p>}
        </div>
    );
}

export { F };
