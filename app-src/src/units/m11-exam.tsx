import React from 'react';
import { F } from '../lesson';
import { Exam } from '../exam';

/* Mathematics unit 11, a school-style mini exam: three exercises, 20 marks, 30 minutes. */

const ar: Exam = {
    title: 'امتحان صغير — السلاسل الإحصائية',
    fact: 'رياضيات · الوحدة 11 · السلاسل الإحصائية',
    duration: '30 دقيقة',
    total: 20,
    intro: 'ثلاثة تمارين كما في ورقة المدرسة، ولكل سؤال علامة. أجب عن كل الأسئلة ثم اضغط «صحّح الامتحان» لترى علامتك والإجابات النموذجية. لا توجد مساعدة ولا تصحيح فوري هنا.',
    sections: [
        {
            n: 1, title: 'التمرين الأول', marks: 6, lead: 'أجب عن الأسئلة الأربعة (1.5 علامة لكل سؤال).',
            questions: [
                { prompt: <>سلسلة: القيمة <F>5</F> ثلاث مرات والقيمة <F>8</F> مرتين. ما متوسطها؟</>, fields: [{ id: 's1q1', label: 'المتوسط', accept: ['6.2', '6,2', '31/5'], target: '6.2', marks: 1.5, answer: <><F>(15 + 16)/5 = 31/5 = 6,2</F>.</> }] },
                { prompt: <>في السلسلة نفسها، ما المدى؟</>, fields: [{ id: 's1q2', label: 'المدى', accept: ['3'], target: '3', marks: 1.5, answer: <><F>8 − 5 = 3</F>.</> }] },
                { prompt: <>سلسلة مرتبة: <F>3 7 9 12 15</F>. ما وسيطها؟</>, fields: [{ id: 's1q3', label: 'الوسيط', accept: ['9'], target: '9', marks: 1.5, answer: <>عدد القيم <F>5</F>، فالوسيط هو القيمة الثالثة <F>9</F>.</> }] },
                { prompt: <>القيمة <F>14</F> ست مرات من أصل <F>10</F> أفراد. ما نسبتها المئوية؟</>, fields: [{ id: 's1q4', label: 'النسبة', accept: ['60', '60%'], target: '60', marks: 1.5, answer: <><F>6/10 = 0,6</F> أي <F>60%</F>.</> }] },
            ],
        },
        {
            n: 2, title: 'التمرين الثاني', marks: 7, lead: 'علامات عشرة تلاميذ: <F>8</F> مرتين، <F>10</F> خمس مرات، <F>12</F> ثلاث مرات. أكمل التكرار النسبي (علامة لكل خانة)، ثم أجب عن السؤالين.',
            table: {
                head: ['العلامة', 'التكرار', 'التكرار النسبي'],
                rows: [
                    ['8', '2', { id: 's2r1', label: 'نسبي 8', accept: ['0.2', '0,2', '1/5'], target: '0.2', marks: 1, answer: <><F>2/10 = 0,2</F>.</> }],
                    ['10', '5', { id: 's2r2', label: 'نسبي 10', accept: ['0.5', '0,5', '1/2'], target: '0.5', marks: 1, answer: <><F>5/10 = 0,5</F>.</> }],
                    ['12', '3', { id: 's2r3', label: 'نسبي 12', accept: ['0.3', '0,3', '3/10'], target: '0.3', marks: 1, answer: <><F>3/10 = 0,3</F>، ومجموع النسب <F>1</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>ما متوسط هذه العلامات؟</>, fields: [{ id: 's2q1', label: 'المتوسط', accept: ['10.2', '10,2'], target: '10.2', marks: 2, answer: <><F>(16 + 50 + 36)/10 = 102/10 = 10,2</F>.</> }] },
                { prompt: <>ما وسيطها؟</>, fields: [{ id: 's2q2', label: 'الوسيط', accept: ['10'], target: '10', marks: 2, answer: <>القيمتان الوسطيتان <F>10</F> و <F>10</F>، فالوسيط <F>10</F>.</> }] },
            ],
        },
        {
            n: 3, title: 'التمرين الثالث', marks: 7, lead: 'أجب عن الأسئلة الثلاثة.',
            questions: [
                { prompt: <>القيمة <F>10</F> أربع مرات والقيمة <F>14</F> ست مرات. ما المتوسط؟</>, fields: [{ id: 's3q1', label: 'المتوسط', accept: ['12.4', '12,4'], target: '12.4', marks: 2, answer: <><F>(40 + 84)/10 = 12,4</F>.</> }] },
                { prompt: <>سلسلة: <F>4 9 9 15</F>. ما مداها؟</>, fields: [{ id: 's3q2', label: 'المدى', accept: ['11'], target: '11', marks: 2, answer: <><F>15 − 4 = 11</F>.</> }] },
                { prompt: <>سلسلة مرتبة: <F>3 7 9 12</F>. ما وسيطها؟</>, fields: [{ id: 's3q3', label: 'الوسيط', accept: ['8'], target: '8', marks: 3, answer: <>العدد زوجي، فالوسيط معدّل القيمتين الوسطيتين: <F>(7 + 9)/2 = 8</F>.</> }] },
            ],
        },
    ],
};

const fr: Exam = {
    title: 'Petit examen — Relevés statistiques',
    fact: 'Mathématiques · Unité 11 · Relevés statistiques',
    duration: '30 minutes',
    total: 20,
    intro: 'Trois exercices comme sur une copie de classe, avec des points par question. Répondez à tout, puis appuyez sur « Corriger l’examen » pour voir votre note et le corrigé. Ici, pas d’indice et pas de correction au fur et à mesure.',
    sections: [
        {
            n: 1, title: 'Exercice 1', marks: 6, lead: 'Répondez aux quatre questions (1,5 point par question).',
            questions: [
                { prompt: <>Série : la valeur <F>5</F> trois fois et la valeur <F>8</F> deux fois. Quelle est la moyenne ?</>, fields: [{ id: 's1q1', label: 'Moyenne', accept: ['6.2', '6,2', '31/5'], target: '6.2', marks: 1.5, answer: <><F>(15 + 16)/5 = 31/5 = 6,2</F>.</> }] },
                { prompt: <>Dans la même série, quelle est l’étendue ?</>, fields: [{ id: 's1q2', label: 'Étendue', accept: ['3'], target: '3', marks: 1.5, answer: <><F>8 − 5 = 3</F>.</> }] },
                { prompt: <>Série ordonnée : <F>3 7 9 12 15</F>. Quelle est la médiane ?</>, fields: [{ id: 's1q3', label: 'Médiane', accept: ['9'], target: '9', marks: 1.5, answer: <>Il y a <F>5</F> valeurs, la médiane est la troisième : <F>9</F>.</> }] },
                { prompt: <>La valeur <F>14</F> apparaît six fois sur <F>10</F> individus. Quel est son pourcentage ?</>, fields: [{ id: 's1q4', label: 'Pourcentage', accept: ['60', '60%'], target: '60', marks: 1.5, answer: <><F>6/10 = 0,6</F>, soit <F>60%</F>.</> }] },
            ],
        },
        {
            n: 2, title: 'Exercice 2', marks: 7, lead: 'Notes de dix élèves : <F>8</F> deux fois, <F>10</F> cinq fois, <F>12</F> trois fois. Complétez la fréquence (1 point par case), puis répondez aux deux questions.',
            table: {
                head: ['Note', 'Effectif', 'Fréquence'],
                rows: [
                    ['8', '2', { id: 's2r1', label: 'fréquence 8', accept: ['0.2', '0,2', '1/5'], target: '0.2', marks: 1, answer: <><F>2/10 = 0,2</F>.</> }],
                    ['10', '5', { id: 's2r2', label: 'fréquence 10', accept: ['0.5', '0,5', '1/2'], target: '0.5', marks: 1, answer: <><F>5/10 = 0,5</F>.</> }],
                    ['12', '3', { id: 's2r3', label: 'fréquence 12', accept: ['0.3', '0,3', '3/10'], target: '0.3', marks: 1, answer: <><F>3/10 = 0,3</F>, la somme fait <F>1</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>Quelle est la moyenne de ces notes ?</>, fields: [{ id: 's2q1', label: 'Moyenne', accept: ['10.2', '10,2'], target: '10.2', marks: 2, answer: <><F>(16 + 50 + 36)/10 = 10,2</F>.</> }] },
                { prompt: <>Quelle est la médiane ?</>, fields: [{ id: 's2q2', label: 'Médiane', accept: ['10'], target: '10', marks: 2, answer: <>Les deux valeurs centrales sont <F>10</F> et <F>10</F>, la médiane est <F>10</F>.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercice 3', marks: 7, lead: 'Répondez aux trois questions.',
            questions: [
                { prompt: <>La valeur <F>10</F> quatre fois et <F>14</F> six fois. Quelle est la moyenne ?</>, fields: [{ id: 's3q1', label: 'Moyenne', accept: ['12.4', '12,4'], target: '12.4', marks: 2, answer: <><F>(40 + 84)/10 = 12,4</F>.</> }] },
                { prompt: <>Série : <F>4 9 9 15</F>. Quelle est son étendue ?</>, fields: [{ id: 's3q2', label: 'Étendue', accept: ['11'], target: '11', marks: 2, answer: <><F>15 − 4 = 11</F>.</> }] },
                { prompt: <>Série ordonnée : <F>3 7 9 12</F>. Quelle est la médiane ?</>, fields: [{ id: 's3q3', label: 'Médiane', accept: ['8'], target: '8', marks: 3, answer: <>Effectif pair : <F>(7 + 9)/2 = 8</F>.</> }] },
            ],
        },
    ],
};

const en: Exam = {
    title: 'Small exam — Statistical series',
    fact: 'Mathematics · Unit 11 · Statistical series',
    duration: '30 minutes',
    total: 20,
    intro: 'Three exercises the way a school paper sets them, with marks on every question. Answer everything, then press “Mark the exam” to see your score and the model answers. There are no hints and no checking as you go here.',
    sections: [
        {
            n: 1, title: 'Exercise 1', marks: 6, lead: 'Answer the four questions (1.5 marks each).',
            questions: [
                { prompt: <>A series: the value <F>5</F> three times and <F>8</F> twice. What is the mean?</>, fields: [{ id: 's1q1', label: 'Mean', accept: ['6.2', '6,2', '31/5'], target: '6.2', marks: 1.5, answer: <><F>(15 + 16)/5 = 31/5 = 6.2</F>.</> }] },
                { prompt: <>In the same series, what is the range?</>, fields: [{ id: 's1q2', label: 'Range', accept: ['3'], target: '3', marks: 1.5, answer: <><F>8 − 5 = 3</F>.</> }] },
                { prompt: <>Ordered series: <F>3 7 9 12 15</F>. What is the median?</>, fields: [{ id: 's1q3', label: 'Median', accept: ['9'], target: '9', marks: 1.5, answer: <>There are <F>5</F> values, so the median is the third: <F>9</F>.</> }] },
                { prompt: <>The value <F>14</F> occurs six times out of <F>10</F> individuals. What percentage is that?</>, fields: [{ id: 's1q4', label: 'Percentage', accept: ['60', '60%'], target: '60', marks: 1.5, answer: <><F>6/10 = 0.6</F>, that is <F>60%</F>.</> }] },
            ],
        },
        {
            n: 2, title: 'Exercise 2', marks: 7, lead: 'Marks of ten pupils: <F>8</F> twice, <F>10</F> five times, <F>12</F> three times. Complete the relative frequency (1 mark per cell), then answer the two questions.',
            table: {
                head: ['Mark', 'Count', 'Relative frequency'],
                rows: [
                    ['8', '2', { id: 's2r1', label: 'freq 8', accept: ['0.2', '0,2', '1/5'], target: '0.2', marks: 1, answer: <><F>2/10 = 0.2</F>.</> }],
                    ['10', '5', { id: 's2r2', label: 'freq 10', accept: ['0.5', '0,5', '1/2'], target: '0.5', marks: 1, answer: <><F>5/10 = 0.5</F>.</> }],
                    ['12', '3', { id: 's2r3', label: 'freq 12', accept: ['0.3', '0,3', '3/10'], target: '0.3', marks: 1, answer: <><F>3/10 = 0.3</F>, and the three add up to <F>1</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>What is the mean of these marks?</>, fields: [{ id: 's2q1', label: 'Mean', accept: ['10.2', '10,2'], target: '10.2', marks: 2, answer: <><F>(16 + 50 + 36)/10 = 10.2</F>.</> }] },
                { prompt: <>What is the median?</>, fields: [{ id: 's2q2', label: 'Median', accept: ['10'], target: '10', marks: 2, answer: <>The two middle values are <F>10</F> and <F>10</F>, so the median is <F>10</F>.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercise 3', marks: 7, lead: 'Answer the three questions.',
            questions: [
                { prompt: <>The value <F>10</F> four times and <F>14</F> six times. What is the mean?</>, fields: [{ id: 's3q1', label: 'Mean', accept: ['12.4', '12,4'], target: '12.4', marks: 2, answer: <><F>(40 + 84)/10 = 12.4</F>.</> }] },
                { prompt: <>Series: <F>4 9 9 15</F>. What is its range?</>, fields: [{ id: 's3q2', label: 'Range', accept: ['11'], target: '11', marks: 2, answer: <><F>15 − 4 = 11</F>.</> }] },
                { prompt: <>Ordered series: <F>3 7 9 12</F>. What is the median?</>, fields: [{ id: 's3q3', label: 'Median', accept: ['8'], target: '8', marks: 3, answer: <>Even count: <F>(7 + 9)/2 = 8</F>.</> }] },
            ],
        },
    ],
};

export const m11Exam = { ar, fr, en };
