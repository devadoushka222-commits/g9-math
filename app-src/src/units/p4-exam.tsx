import React from 'react';
import { F } from '../lesson';
import { Exam } from '../exam';

/* Physics unit 4, a school-style mini exam: three exercises, 20 marks, 30 minutes. */

const ar: Exam = {
    title: 'امتحان صغير — النواقل الأومية',
    fact: 'فيزياء · الفصل 4 · النواقل الأومية',
    duration: '30 دقيقة',
    total: 20,
    intro: 'ثلاثة تمارين كما في ورقة المدرسة، ولكل سؤال علامة. أجب عن كل الأسئلة ثم اضغط «صحّح الامتحان» لترى علامتك والإجابات النموذجية. لا توجد مساعدة ولا تصحيح فوري هنا.',
    sections: [
        {
            n: 1, title: 'التمرين الأول', marks: 6, lead: 'أجب عن الأسئلة الأربعة (1.5 علامة لكل سؤال).',
            questions: [
                { prompt: <>ناقل أومي مقاومته <F>4 Ω</F> وتوتره <F>12 V</F>. ما شدة التيار فيه بالأمبير؟</>, fields: [{ id: 's1q1', label: 'الشدة', accept: ['3'], target: '3', marks: 1.5, answer: <><F>I = 12/4 = 3 A</F>.</> }] },
                { prompt: <>ناقل أومي شدة التيار فيه <F>0,5 A</F> وتوتره <F>6 V</F>. ما مقاومته بالأوم؟</>, fields: [{ id: 's1q2', label: 'المقاومة', accept: ['12'], target: '12', marks: 1.5, answer: <><F>R = 6/0,5 = 12 Ω</F>.</> }] },
                { prompt: <>ناقلان <F>4 Ω</F> و <F>6 Ω</F> على التسلسل. ما المقاومة المكافئة؟</>, fields: [{ id: 's1q3', label: 'المكافئة', accept: ['10'], target: '10', marks: 1.5, answer: <><F>R = 4 + 6 = 10 Ω</F>.</> }] },
                { prompt: <>ناقلان <F>6 Ω</F> و <F>3 Ω</F> على التوازي. ما المقاومة المكافئة؟</>, fields: [{ id: 's1q4', label: 'المكافئة', accept: ['2'], target: '2', marks: 1.5, answer: <><F>(6 × 3)/(6 + 3) = 18/9 = 2 Ω</F>.</> }] },
            ],
        },
        {
            n: 2, title: 'التمرين الثاني', marks: 7, lead: 'أكمل المقاومة في الجدول (علامة لكل خانة)، ثم أجب عن السؤالين.',
            table: {
                head: ['التوتر U (V)', 'الشدة I (A)', 'المقاومة R (Ω)'],
                rows: [
                    ['12', '3', { id: 's2r1', label: 'R صف 1', accept: ['4'], target: '4', marks: 1, answer: <><F>R = 12/3 = 4 Ω</F>.</> }],
                    ['6', '0,5', { id: 's2r2', label: 'R صف 2', accept: ['12'], target: '12', marks: 1, answer: <><F>R = 6/0,5 = 12 Ω</F>.</> }],
                    ['9', '3', { id: 's2r3', label: 'R صف 3', accept: ['3'], target: '3', marks: 1, answer: <><F>R = 9/3 = 3 Ω</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>ما المقاومة المكافئة لناقلين <F>5 Ω</F> و <F>10 Ω</F> على التسلسل؟</>, fields: [{ id: 's2q1', label: 'المقاومة', accept: ['15'], target: '15', marks: 2, answer: <><F>R = 5 + 10 = 15 Ω</F>.</> }] },
                { prompt: <>ما المقاومة المكافئة لناقلين <F>12 Ω</F> و <F>6 Ω</F> على التوازي؟</>, fields: [{ id: 's2q2', label: 'المقاومة', accept: ['4'], target: '4', marks: 2, answer: <><F>R = (12 × 6) ÷ (12 + 6) = 72 ÷ 18 = 4 Ω</F>.</> }] },
            ],
        },
        {
            n: 3, title: 'التمرين الثالث', marks: 7, lead: 'أجب عن الأسئلة الثلاثة.',
            questions: [
                { prompt: <>ناقل مقاومته <F>1100 Ω</F> على توتر <F>220 V</F>. ما شدة التيار فيه؟</>, fields: [{ id: 's3q1', label: 'الشدة', accept: ['0.2', '0,2'], target: '0.2', marks: 2, answer: <><F>I = 220/1100 = 0,2 A</F>.</> }] },
                { prompt: <>ناقل <F>6 Ω</F> يمر فيه تيار <F>0,5 A</F>. ما التوتر بين طرفيه؟</>, fields: [{ id: 's3q2', label: 'التوتر', accept: ['3'], target: '3', marks: 2, answer: <><F>U = 6 × 0,5 = 3 V</F>.</> }] },
                { prompt: <>ناقلان متساويان <F>4 Ω</F> و <F>4 Ω</F> على التوازي. ما المقاومة المكافئة؟</>, fields: [{ id: 's3q3', label: 'المكافئة', accept: ['2'], target: '2', marks: 3, answer: <><F>(4 × 4)/(4 + 4) = 16/8 = 2 Ω</F>، أي نصف مقاومة أحد الناقلين.</> }] },
            ],
        },
    ],
};

const fr: Exam = {
    title: 'Petit examen — Conducteurs ohmiques',
    fact: 'Physique · Chapitre 4 · Conducteurs ohmiques',
    duration: '30 minutes',
    total: 20,
    intro: 'Trois exercices comme sur une copie de classe, avec des points par question. Répondez à tout, puis appuyez sur « Corriger l’examen » pour voir votre note et le corrigé. Ici, pas d’indice et pas de correction au fur et à mesure.',
    sections: [
        {
            n: 1, title: 'Exercice 1', marks: 6, lead: 'Répondez aux quatre questions (1,5 point par question).',
            questions: [
                { prompt: <>Un conducteur ohmique de <F>4 Ω</F> sous <F>12 V</F>. Quelle est l’intensité en ampères ?</>, fields: [{ id: 's1q1', label: 'Intensité', accept: ['3'], target: '3', marks: 1.5, answer: <><F>I = 12/4 = 3 A</F>.</> }] },
                { prompt: <>Un conducteur ohmique traversé par <F>0,5 A</F> sous <F>6 V</F>. Quelle est sa résistance ?</>, fields: [{ id: 's1q2', label: 'Résistance', accept: ['12'], target: '12', marks: 1.5, answer: <><F>R = 6/0,5 = 12 Ω</F>.</> }] },
                { prompt: <>Deux conducteurs de <F>4 Ω</F> et <F>6 Ω</F> en série. Quelle est la résistance équivalente ?</>, fields: [{ id: 's1q3', label: 'Équivalente', accept: ['10'], target: '10', marks: 1.5, answer: <><F>R = 4 + 6 = 10 Ω</F>.</> }] },
                { prompt: <>Deux conducteurs de <F>6 Ω</F> et <F>3 Ω</F> en dérivation. Quelle est la résistance équivalente ?</>, fields: [{ id: 's1q4', label: 'Équivalente', accept: ['2'], target: '2', marks: 1.5, answer: <><F>(6 × 3)/(6 + 3) = 18/9 = 2 Ω</F>.</> }] },
            ],
        },
        {
            n: 2, title: 'Exercice 2', marks: 7, lead: 'Complétez la résistance dans le tableau (1 point par case), puis répondez aux deux questions.',
            table: {
                head: ['Tension U (V)', 'Intensité I (A)', 'Résistance R (Ω)'],
                rows: [
                    ['12', '3', { id: 's2r1', label: 'R ligne 1', accept: ['4'], target: '4', marks: 1, answer: <><F>R = 12/3 = 4 Ω</F>.</> }],
                    ['6', '0,5', { id: 's2r2', label: 'R ligne 2', accept: ['12'], target: '12', marks: 1, answer: <><F>R = 6/0,5 = 12 Ω</F>.</> }],
                    ['9', '3', { id: 's2r3', label: 'R ligne 3', accept: ['3'], target: '3', marks: 1, answer: <><F>R = 9/3 = 3 Ω</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>Quelle est la résistance équivalente de <F>5 Ω</F> et <F>10 Ω</F> en série ?</>, fields: [{ id: 's2q1', label: 'Résistance', accept: ['15'], target: '15', marks: 2, answer: <><F>R = 5 + 10 = 15 Ω</F>.</> }] },
                { prompt: <>Quelle est la résistance équivalente de <F>12 Ω</F> et <F>6 Ω</F> en dérivation ?</>, fields: [{ id: 's2q2', label: 'Résistance', accept: ['4'], target: '4', marks: 2, answer: <><F>R = (12 × 6) ÷ (12 + 6) = 72 ÷ 18 = 4 Ω</F>.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercice 3', marks: 7, lead: 'Répondez aux trois questions.',
            questions: [
                { prompt: <>Un conducteur de <F>1100 Ω</F> sous <F>220 V</F>. Quelle est l’intensité ?</>, fields: [{ id: 's3q1', label: 'Intensité', accept: ['0.2', '0,2'], target: '0.2', marks: 2, answer: <><F>I = 220/1100 = 0,2 A</F>.</> }] },
                { prompt: <>Un conducteur de <F>6 Ω</F> traversé par <F>0,5 A</F>. Quelle est la tension à ses bornes ?</>, fields: [{ id: 's3q2', label: 'Tension', accept: ['3'], target: '3', marks: 2, answer: <><F>U = 6 × 0,5 = 3 V</F>.</> }] },
                { prompt: <>Deux conducteurs égaux de <F>4 Ω</F> en dérivation. Quelle est la résistance équivalente ?</>, fields: [{ id: 's3q3', label: 'Équivalente', accept: ['2'], target: '2', marks: 3, answer: <><F>(4 × 4)/(4 + 4) = 16/8 = 2 Ω</F>, la moitié d’un seul.</> }] },
            ],
        },
    ],
};

const en: Exam = {
    title: 'Small exam — Ohmic conductors',
    fact: 'Physics · Chapter 4 · Ohmic conductors',
    duration: '30 minutes',
    total: 20,
    intro: 'Three exercises the way a school paper sets them, with marks on every question. Answer everything, then press “Mark the exam” to see your score and the model answers. There are no hints and no checking as you go here.',
    sections: [
        {
            n: 1, title: 'Exercise 1', marks: 6, lead: 'Answer the four questions (1.5 marks each).',
            questions: [
                { prompt: <>An ohmic conductor of <F>4 Ω</F> under <F>12 V</F>. What is the current in amperes?</>, fields: [{ id: 's1q1', label: 'Current', accept: ['3'], target: '3', marks: 1.5, answer: <><F>I = 12/4 = 3 A</F>.</> }] },
                { prompt: <>An ohmic conductor carries <F>0.5 A</F> under <F>6 V</F>. What is its resistance?</>, fields: [{ id: 's1q2', label: 'Resistance', accept: ['12'], target: '12', marks: 1.5, answer: <><F>R = 6/0.5 = 12 Ω</F>.</> }] },
                { prompt: <>Two conductors of <F>4 Ω</F> and <F>6 Ω</F> in series. What is the equivalent resistance?</>, fields: [{ id: 's1q3', label: 'Equivalent', accept: ['10'], target: '10', marks: 1.5, answer: <><F>R = 4 + 6 = 10 Ω</F>.</> }] },
                { prompt: <>Two conductors of <F>6 Ω</F> and <F>3 Ω</F> in parallel. What is the equivalent resistance?</>, fields: [{ id: 's1q4', label: 'Equivalent', accept: ['2'], target: '2', marks: 1.5, answer: <><F>(6 × 3)/(6 + 3) = 18/9 = 2 Ω</F>.</> }] },
            ],
        },
        {
            n: 2, title: 'Exercise 2', marks: 7, lead: 'Complete the resistance column (1 mark per cell), then answer the two questions.',
            table: {
                head: ['Voltage U (V)', 'Current I (A)', 'Resistance R (Ω)'],
                rows: [
                    ['12', '3', { id: 's2r1', label: 'R row 1', accept: ['4'], target: '4', marks: 1, answer: <><F>R = 12/3 = 4 Ω</F>.</> }],
                    ['6', '0.5', { id: 's2r2', label: 'R row 2', accept: ['12'], target: '12', marks: 1, answer: <><F>R = 6/0.5 = 12 Ω</F>.</> }],
                    ['9', '3', { id: 's2r3', label: 'R row 3', accept: ['3'], target: '3', marks: 1, answer: <><F>R = 9/3 = 3 Ω</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>What is the equivalent resistance of <F>5 Ω</F> and <F>10 Ω</F> in series?</>, fields: [{ id: 's2q1', label: 'Resistance', accept: ['15'], target: '15', marks: 2, answer: <><F>R = 5 + 10 = 15 Ω</F>.</> }] },
                { prompt: <>What is the equivalent resistance of <F>12 Ω</F> and <F>6 Ω</F> in parallel?</>, fields: [{ id: 's2q2', label: 'Resistance', accept: ['4'], target: '4', marks: 2, answer: <><F>R = (12 × 6) ÷ (12 + 6) = 72 ÷ 18 = 4 Ω</F>.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercise 3', marks: 7, lead: 'Answer the three questions.',
            questions: [
                { prompt: <>A <F>1100 Ω</F> conductor under <F>220 V</F>. What is the current?</>, fields: [{ id: 's3q1', label: 'Current', accept: ['0.2', '0,2'], target: '0.2', marks: 2, answer: <><F>I = 220/1100 = 0.2 A</F>.</> }] },
                { prompt: <>A <F>6 Ω</F> conductor carries <F>0.5 A</F>. What is the voltage across it?</>, fields: [{ id: 's3q2', label: 'Voltage', accept: ['3'], target: '3', marks: 2, answer: <><F>U = 6 × 0.5 = 3 V</F>.</> }] },
                { prompt: <>Two equal <F>4 Ω</F> conductors in parallel. What is the equivalent resistance?</>, fields: [{ id: 's3q3', label: 'Equivalent', accept: ['2'], target: '2', marks: 3, answer: <><F>(4 × 4)/(4 + 4) = 16/8 = 2 Ω</F>, half of one conductor.</> }] },
            ],
        },
    ],
};

export const p4Exam = { ar, fr, en };
