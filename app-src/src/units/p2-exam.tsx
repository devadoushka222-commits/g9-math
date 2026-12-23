import React from 'react';
import { F } from '../lesson';
import { Exam } from '../exam';

/* Physics unit 2, a school-style mini exam: three exercises, 20 marks, 30 minutes. */

const ar: Exam = {
    title: 'امتحان صغير — التوترات المتناوبة',
    fact: 'فيزياء · الفصل 2 · التوترات المتناوبة',
    duration: '30 دقيقة',
    total: 20,
    intro: 'ثلاثة تمارين كما في ورقة المدرسة، ولكل سؤال علامة. أجب عن كل الأسئلة ثم اضغط «صحّح الامتحان» لترى علامتك والإجابات النموذجية. لا توجد مساعدة ولا تصحيح فوري هنا.',
    sections: [
        {
            n: 1, title: 'التمرين الأول', marks: 6, lead: 'أجب عن الأسئلة الأربعة (1.5 علامة لكل سؤال).',
            questions: [
                { prompt: <>توتر متناوب دوره <F>0,02 s</F>. ما تواتره بالهرتز؟</>, fields: [{ id: 's1q1', label: 'التواتر', accept: ['50'], target: '50', marks: 1.5, answer: <><F>f = 1/0,02 = 50 Hz</F>.</> }] },
                { prompt: <>توتر متناوب تواتره <F>50 Hz</F>. ما دوره بالثانية؟</>, fields: [{ id: 's1q2', label: 'الدور', accept: ['0.02', '0,02', '1/50'], target: '0.02', marks: 1.5, answer: <><F>T = 1/50 = 0,02 s</F>.</> }] },
                { prompt: <>القيمة المنتجة لتوتر الشبكة <F>220 V</F>. ما قيمته العظمى، بالتقريب إلى الفولط؟</>, fields: [{ id: 's1q3', label: 'القيمة العظمى', accept: ['311', '310', '310.2'], target: '311', marks: 1.5, answer: <><F>1,41 × 220 = 310,2 V</F>، أي نحو <F>311 V</F>.</> }] },
                { prompt: <>توتر متناوب قيمته العظمى <F>12 V</F>. ما قيمته المنتجة، بالتقريب إلى جزء من عشرة؟</>, fields: [{ id: 's1q4', label: 'القيمة المنتجة', accept: ['8.5', '8,5'], target: '8.5', marks: 1.5, answer: <><F>12/1,41 ≈ 8,5 V</F>.</> }] },
            ],
        },
        {
            n: 2, title: 'التمرين الثاني', marks: 7, lead: 'أكمل الدور في الجدول (علامة لكل خانة)، ثم أجب عن السؤالين.',
            table: {
                head: ['التواتر f (Hz)', 'الدور T (s)'],
                rows: [
                    ['50', { id: 's2r1', label: 'T عند 50', accept: ['0.02', '0,02', '1/50'], target: '0.02', marks: 1, answer: <><F>T = 1/50 = 0,02 s</F>.</> }],
                    ['25', { id: 's2r2', label: 'T عند 25', accept: ['0.04', '0,04', '1/25'], target: '0.04', marks: 1, answer: <><F>T = 1/25 = 0,04 s</F>.</> }],
                    ['100', { id: 's2r3', label: 'T عند 100', accept: ['0.01', '0,01', '1/100'], target: '0.01', marks: 1, answer: <><F>T = 1/100 = 0,01 s</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>ما القيمة العظمى لتوتر الشبكة <F>220 V</F>، بالتقريب إلى الفولط؟</>, fields: [{ id: 's2q1', label: 'القيمة العظمى', accept: ['311', '310', '310.2'], target: '311', marks: 2, answer: <><F>1,41 × 220 = 310,2 V</F>، أي نحو <F>311 V</F>.</> }] },
                { prompt: <>توتر متناوب قيمته العظمى <F>14,1 V</F>. ما قيمته المنتجة؟</>, fields: [{ id: 's2q2', label: 'القيمة المنتجة', accept: ['10'], target: '10', marks: 2, answer: <><F>14,1/1,41 = 10 V</F>.</> }] },
            ],
        },
        {
            n: 3, title: 'التمرين الثالث', marks: 7, lead: 'أجب عن الأسئلة الثلاثة.',
            questions: [
                { prompt: <>توتر متناوب دوره <F>0,04 s</F>. ما تواتره بالهرتز؟</>, fields: [{ id: 's3q1', label: 'التواتر', accept: ['25'], target: '25', marks: 2, answer: <><F>f = 1/0,04 = 25 Hz</F>.</> }] },
                { prompt: <>على راسم الإشارة انحراف عمودي <F>4</F> تدريجات وحساسية <F>2 V/div</F>. ما القيمة العظمى للتوتر؟</>, fields: [{ id: 's3q2', label: 'القيمة العظمى', accept: ['8'], target: '8', marks: 2, answer: <><F>Umax = 4 × 2 = 8 V</F>.</> }] },
                { prompt: <>لهذا التوتر نفسه، ما القيمة المنتجة، بالتقريب إلى جزء من عشرة؟</>, fields: [{ id: 's3q3', label: 'القيمة المنتجة', accept: ['5.7', '5,7'], target: '5.7', marks: 3, answer: <><F>8/1,41 ≈ 5,7 V</F>.</> }] },
            ],
        },
    ],
};

const fr: Exam = {
    title: 'Petit examen — Tensions alternatives',
    fact: 'Physique · Chapitre 2 · Tensions alternatives',
    duration: '30 minutes',
    total: 20,
    intro: 'Trois exercices comme sur une copie de classe, avec des points par question. Répondez à tout, puis appuyez sur « Corriger l’examen » pour voir votre note et le corrigé. Ici, pas d’indice et pas de correction au fur et à mesure.',
    sections: [
        {
            n: 1, title: 'Exercice 1', marks: 6, lead: 'Répondez aux quatre questions (1,5 point par question).',
            questions: [
                { prompt: <>Une tension alternative a une période de <F>0,02 s</F>. Quelle est sa fréquence en hertz ?</>, fields: [{ id: 's1q1', label: 'Fréquence', accept: ['50'], target: '50', marks: 1.5, answer: <><F>f = 1/0,02 = 50 Hz</F>.</> }] },
                { prompt: <>Une tension alternative a une fréquence de <F>50 Hz</F>. Quelle est sa période en seconde ?</>, fields: [{ id: 's1q2', label: 'Période', accept: ['0.02', '0,02', '1/50'], target: '0.02', marks: 1.5, answer: <><F>T = 1/50 = 0,02 s</F>.</> }] },
                { prompt: <>La tension efficace du secteur est <F>220 V</F>. Quelle est sa valeur maximale, arrondie au volt ?</>, fields: [{ id: 's1q3', label: 'Valeur max', accept: ['311', '310', '310.2'], target: '311', marks: 1.5, answer: <><F>1,41 × 220 = 310,2 V</F>, soit environ <F>311 V</F>.</> }] },
                { prompt: <>Une tension alternative a une valeur maximale de <F>12 V</F>. Quelle est sa valeur efficace, au dixième près ?</>, fields: [{ id: 's1q4', label: 'Valeur efficace', accept: ['8.5', '8,5'], target: '8.5', marks: 1.5, answer: <><F>12/1,41 ≈ 8,5 V</F>.</> }] },
            ],
        },
        {
            n: 2, title: 'Exercice 2', marks: 7, lead: 'Complétez la période dans le tableau (1 point par case), puis répondez aux deux questions.',
            table: {
                head: ['Fréquence f (Hz)', 'Période T (s)'],
                rows: [
                    ['50', { id: 's2r1', label: 'T pour 50', accept: ['0.02', '0,02', '1/50'], target: '0.02', marks: 1, answer: <><F>T = 1/50 = 0,02 s</F>.</> }],
                    ['25', { id: 's2r2', label: 'T pour 25', accept: ['0.04', '0,04', '1/25'], target: '0.04', marks: 1, answer: <><F>T = 1/25 = 0,04 s</F>.</> }],
                    ['100', { id: 's2r3', label: 'T pour 100', accept: ['0.01', '0,01', '1/100'], target: '0.01', marks: 1, answer: <><F>T = 1/100 = 0,01 s</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>Quelle est la valeur maximale de la tension du secteur <F>220 V</F>, arrondie au volt ?</>, fields: [{ id: 's2q1', label: 'Valeur max', accept: ['311', '310', '310.2'], target: '311', marks: 2, answer: <><F>1,41 × 220 = 310,2 V</F>, soit environ <F>311 V</F>.</> }] },
                { prompt: <>Une tension alternative a une valeur maximale de <F>14,1 V</F>. Quelle est sa valeur efficace ?</>, fields: [{ id: 's2q2', label: 'Valeur efficace', accept: ['10'], target: '10', marks: 2, answer: <><F>14,1/1,41 = 10 V</F>.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercice 3', marks: 7, lead: 'Répondez aux trois questions.',
            questions: [
                { prompt: <>Une tension alternative a une période de <F>0,04 s</F>. Quelle est sa fréquence en hertz ?</>, fields: [{ id: 's3q1', label: 'Fréquence', accept: ['25'], target: '25', marks: 2, answer: <><F>f = 1/0,04 = 25 Hz</F>.</> }] },
                { prompt: <>Sur un oscilloscope, la déviation verticale est de <F>4</F> divisions avec <F>2 V/div</F>. Quelle est la valeur maximale ?</>, fields: [{ id: 's3q2', label: 'Valeur max', accept: ['8'], target: '8', marks: 2, answer: <><F>Umax = 4 × 2 = 8 V</F>.</> }] },
                { prompt: <>Pour cette même tension, quelle est la valeur efficace, au dixième près ?</>, fields: [{ id: 's3q3', label: 'Valeur efficace', accept: ['5.7', '5,7'], target: '5.7', marks: 3, answer: <><F>8/1,41 ≈ 5,7 V</F>.</> }] },
            ],
        },
    ],
};

const en: Exam = {
    title: 'Small exam — Alternating voltages',
    fact: 'Physics · Chapter 2 · Alternating voltages',
    duration: '30 minutes',
    total: 20,
    intro: 'Three exercises the way a school paper sets them, with marks on every question. Answer everything, then press “Mark the exam” to see your score and the model answers. There are no hints and no checking as you go here.',
    sections: [
        {
            n: 1, title: 'Exercise 1', marks: 6, lead: 'Answer the four questions (1.5 marks each).',
            questions: [
                { prompt: <>An alternating voltage has period <F>0.02 s</F>. What is its frequency in hertz?</>, fields: [{ id: 's1q1', label: 'Frequency', accept: ['50'], target: '50', marks: 1.5, answer: <><F>f = 1/0.02 = 50 Hz</F>.</> }] },
                { prompt: <>An alternating voltage has frequency <F>50 Hz</F>. What is its period in seconds?</>, fields: [{ id: 's1q2', label: 'Period', accept: ['0.02', '0,02', '1/50'], target: '0.02', marks: 1.5, answer: <><F>T = 1/50 = 0.02 s</F>.</> }] },
                { prompt: <>The mains voltage has effective value <F>220 V</F>. What is its peak value, to the nearest volt?</>, fields: [{ id: 's1q3', label: 'Peak', accept: ['311', '310', '310.2'], target: '311', marks: 1.5, answer: <><F>1.41 × 220 = 310.2 V</F>, about <F>311 V</F>.</> }] },
                { prompt: <>An alternating voltage has peak value <F>12 V</F>. What is its effective value, to one decimal place?</>, fields: [{ id: 's1q4', label: 'Effective', accept: ['8.5', '8,5'], target: '8.5', marks: 1.5, answer: <><F>12/1.41 ≈ 8.5 V</F>.</> }] },
            ],
        },
        {
            n: 2, title: 'Exercise 2', marks: 7, lead: 'Complete the period column (1 mark per cell), then answer the two questions.',
            table: {
                head: ['Frequency f (Hz)', 'Period T (s)'],
                rows: [
                    ['50', { id: 's2r1', label: 'T at 50', accept: ['0.02', '0,02', '1/50'], target: '0.02', marks: 1, answer: <><F>T = 1/50 = 0.02 s</F>.</> }],
                    ['25', { id: 's2r2', label: 'T at 25', accept: ['0.04', '0,04', '1/25'], target: '0.04', marks: 1, answer: <><F>T = 1/25 = 0.04 s</F>.</> }],
                    ['100', { id: 's2r3', label: 'T at 100', accept: ['0.01', '0,01', '1/100'], target: '0.01', marks: 1, answer: <><F>T = 1/100 = 0.01 s</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>What is the peak value of the <F>220 V</F> mains voltage, to the nearest volt?</>, fields: [{ id: 's2q1', label: 'Peak', accept: ['311', '310', '310.2'], target: '311', marks: 2, answer: <><F>1.41 × 220 = 310.2 V</F>, about <F>311 V</F>.</> }] },
                { prompt: <>An alternating voltage has peak value <F>14.1 V</F>. What is its effective value?</>, fields: [{ id: 's2q2', label: 'Effective', accept: ['10'], target: '10', marks: 2, answer: <><F>14.1/1.41 = 10 V</F>.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercise 3', marks: 7, lead: 'Answer the three questions.',
            questions: [
                { prompt: <>An alternating voltage has period <F>0.04 s</F>. What is its frequency in hertz?</>, fields: [{ id: 's3q1', label: 'Frequency', accept: ['25'], target: '25', marks: 2, answer: <><F>f = 1/0.04 = 25 Hz</F>.</> }] },
                { prompt: <>On an oscilloscope the vertical deflection is <F>4</F> divisions at <F>2 V/div</F>. What is the peak voltage?</>, fields: [{ id: 's3q2', label: 'Peak', accept: ['8'], target: '8', marks: 2, answer: <><F>Umax = 4 × 2 = 8 V</F>.</> }] },
                { prompt: <>For that same voltage, what is the effective value, to one decimal place?</>, fields: [{ id: 's3q3', label: 'Effective', accept: ['5.7', '5,7'], target: '5.7', marks: 3, answer: <><F>8/1.41 ≈ 5.7 V</F>.</> }] },
            ],
        },
    ],
};

export const p2Exam = { ar, fr, en };
