import React from 'react';
import { F } from '../lesson';
import { Exam } from '../exam';

/* Mathematics unit 6, a school-style mini exam: three exercises, 20 marks, 30 minutes. */

const ar: Exam = {
    title: 'امتحان صغير — خاصية طاليس',
    fact: 'رياضيات · الوحدة 6 · خاصية طاليس',
    duration: '30 دقيقة',
    total: 20,
    intro: 'ثلاثة تمارين كما في ورقة المدرسة، ولكل سؤال علامة. أجب عن كل الأسئلة ثم اضغط «صحّح الامتحان» لترى علامتك والإجابات النموذجية. لا توجد مساعدة ولا تصحيح فوري هنا.',
    sections: [
        {
            n: 1,
            title: 'التمرين الأول',
            marks: 6,
            lead: 'أجب عن الأسئلة الأربعة (1.5 علامة لكل سؤال).',
            questions: [
                {
                    prompt: <>في المثلث <F>ABC</F>: <F>AB = 6</F> و <span className="app-end"><F>AC = 9</F>.</span> <F>M</F> على <F>[AB]</F> حيث <F>AM = 2</F>، و <F>(MN) ∥ (BC)</F>. ما <F>AN</F>؟</>,
                    fields: [{ id: 's1q1', label: 'AN', accept: ['3'], target: '3', marks: 1.5, answer: <><F>AM/AB = 2/6 = 1/3</F> و <F>AN = 9 × 1/3 = 3</F>.</> }],
                },
                {
                    prompt: <>في المثلث <F>ABC</F>: <F>AB = 8</F> و <F>BC = 12</F>. <F>M</F> على <F>[AB]</F> حيث <F>AM = 6</F>، و <F>(MN) ∥ (BC)</F>. ما <F>MN</F>؟</>,
                    fields: [{ id: 's1q2', label: 'MN', accept: ['9'], target: '9', marks: 1.5, answer: <><F>AM/AB = 6/8 = 3/4</F> و <F>MN = 12 × 3/4 = 9</F>.</> }],
                },
                {
                    prompt: <>في المثلث <F>ABC</F>: <F>AB = 5</F> و <F>AC = 7</F>. <F>M</F> على <F>[AB]</F> حيث <F>AM = 2,5</F>، و <F>N</F> على <F>[AC]</F> حيث <F>AN = 3,5</F>. هل <F>(MN) ∥ (BC)</F>؟</>,
                    fields: [{ id: 's1q3', label: 'الجواب', accept: ['نعم', 'متوازيان', 'متوازي', 'yes', 'oui'], marks: 1.5, answer: <><F>2,5/5 = 0,5</F> و <F>3,5/7 = 0,5</F>، فالنسبتان متساويتان والنقاط مرتبة، إذن <F>(MN) ∥ (BC)</F>.</> }],
                },
                {
                    prompt: <>في المثلث <F>ABC</F>: <F>AB = 4</F> و <F>AC = 6</F>. <F>AM = 3</F> و <F>AN = 4</F>. هل <F>(MN) ∥ (BC)</F>؟</>,
                    fields: [{ id: 's1q4', label: 'الجواب', accept: ['لا', 'غير متوازيان', 'no', 'non'], marks: 1.5, answer: <><F>3/4 = 0,75</F> و <F>4/6 ≈ 0,67</F>، فالنسبتان مختلفتان والمستقيمان غير متوازيين.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'التمرين الثاني',
            marks: 7,
            lead: 'في كل صف <F>(MN) ∥ (BC)</F>. أكمل خانة <F>AN</F> (علامة لكل خانة)، ثم أجب عن السؤالين.',
            table: {
                head: ['AB', 'AC', 'AM', 'AN'],
                rows: [
                    ['6', '9', '4', { id: 's2r1', label: 'AN صف 1', accept: ['6'], target: '6', marks: 1, answer: <><F>AN = 9 × 4/6 = 6</F>.</> }],
                    ['10', '12', '6', { id: 's2r2', label: 'AN صف 2', accept: ['7.2', '7,2', '36/5'], target: '7.2', marks: 1, answer: <><F>AN = 12 × 6/10 = 7,2</F>.</> }],
                    ['8', '12', '2', { id: 's2r3', label: 'AN صف 3', accept: ['3'], target: '3', marks: 1, answer: <><F>AN = 12 × 2/8 = 3</F>.</> }],
                ],
            },
            questions: [
                {
                    prompt: <>ما معامل التصغير <F>k = AM/AB</F> في الصف الأول؟</>,
                    fields: [{ id: 's2q1', label: 'k', accept: ['2/3', '0.6666666667', '0.67'], marks: 1.5, answer: <><F>k = 4/6 = 2/3</F>.</> }],
                },
                {
                    prompt: <>في الصف الثاني <F>BC = 15</F>. ما <F>MN</F>؟</>,
                    fields: [{ id: 's2q2', label: 'MN', accept: ['9'], target: '9', marks: 2.5, answer: <><F>k = 6/10 = 0,6</F> و <F>MN = 15 × 0,6 = 9</F>.</> }],
                },
            ],
        },
        {
            n: 3,
            title: 'التمرين الثالث',
            marks: 7,
            lead: 'أجب عن الأسئلة الثلاثة.',
            questions: [
                {
                    prompt: <>في المثلث <F>ABC</F>: <F>AB = 5</F> و <F>BC = 10</F> و <F>AM = 3</F> مع <F>(MN) ∥ (BC)</F>. ما <F>MN</F>؟</>,
                    fields: [{ id: 's3q1', label: 'MN', accept: ['6'], target: '6', marks: 2, answer: <><F>AM/AB = 3/5</F> و <F>MN = 10 × 3/5 = 6</F>.</> }],
                },
                {
                    prompt: <>في المثلث <F>ABC</F>: <F>AB = 7</F> و <F>AC = 14</F> و <F>AM = 3</F> و <F>AN = 6</F>. هل <F>(MN) ∥ (BC)</F>؟</>,
                    fields: [{ id: 's3q2', label: 'الجواب', accept: ['نعم', 'متوازيان', 'yes', 'oui'], marks: 2, answer: <><F>3/7</F> و <F>6/14 = 3/7</F>، فالنسبتان متساويتان، إذن <F>(MN) ∥ (BC)</F>.</> }],
                },
                {
                    prompt: <>برّر: <F>M</F> منتصف <F>[AB]</F> و <F>N</F> منتصف <F>[AC]</F>. ما نسبة <F>MN/BC</F>؟ اكتب الكسر.</>,
                    fields: [{ id: 's3q3', label: 'النسبة', accept: ['1/2', '0.5', 'نصف'], marks: 3, answer: <><F>AM/AB = 1/2</F>، فحسب طاليس <F>MN/BC = 1/2</F>، والمستقيم <F>(MN)</F> يوازي <F>(BC)</F>.</> }],
                },
            ],
        },
    ],
};

const fr: Exam = {
    title: 'Petit examen — Propriété de Thalès',
    fact: 'Mathématiques · Unité 6 · Propriété de Thalès',
    duration: '30 minutes',
    total: 20,
    intro: 'Trois exercices comme sur une copie de classe, avec des points par question. Répondez à tout, puis appuyez sur « Corriger l’examen » pour voir votre note et le corrigé. Ici, pas d’indice et pas de correction au fur et à mesure.',
    sections: [
        {
            n: 1,
            title: 'Exercice 1',
            marks: 6,
            lead: 'Répondez aux quatre questions (1,5 point par question).',
            questions: [
                {
                    prompt: <>Dans le triangle <F>ABC</F> : <F>AB = 6</F> et <span className="app-end"><F>AC = 9</F>.</span> <F>M</F> est sur <F>[AB]</F> avec <F>AM = 2</F>, et <F>(MN) ∥ (BC)</F>. Combien vaut <F>AN</F> ?</>,
                    fields: [{ id: 's1q1', label: 'AN', accept: ['3'], target: '3', marks: 1.5, answer: <><F>AM/AB = 2/6 = 1/3</F> et <F>AN = 9 × 1/3 = 3</F>.</> }],
                },
                {
                    prompt: <>Dans le triangle <F>ABC</F> : <F>AB = 8</F> et <F>BC = 12</F>. <F>M</F> est sur <F>[AB]</F> avec <F>AM = 6</F>, et <F>(MN) ∥ (BC)</F>. Combien vaut <F>MN</F> ?</>,
                    fields: [{ id: 's1q2', label: 'MN', accept: ['9'], target: '9', marks: 1.5, answer: <><F>AM/AB = 6/8 = 3/4</F> et <F>MN = 12 × 3/4 = 9</F>.</> }],
                },
                {
                    prompt: <>Dans le triangle <F>ABC</F> : <F>AB = 5</F> et <F>AC = 7</F>. <F>AM = 2,5</F> et <F>AN = 3,5</F>. Les droites <F>(MN)</F> et <F>(BC)</F> sont-elles parallèles ?</>,
                    fields: [{ id: 's1q3', label: 'Réponse', accept: ['oui', 'yes', 'parallèles', 'paralleles'], marks: 1.5, answer: <><F>2,5/5 = 0,5</F> et <F>3,5/7 = 0,5</F> : les rapports sont égaux et les points sont bien placés, donc <F>(MN) ∥ (BC)</F>.</> }],
                },
                {
                    prompt: <>Dans le triangle <F>ABC</F> : <F>AB = 4</F>, <F>AC = 6</F>, <F>AM = 3</F>, <F>AN = 4</F>. Les droites <F>(MN)</F> et <F>(BC)</F> sont-elles parallèles ?</>,
                    fields: [{ id: 's1q4', label: 'Réponse', accept: ['non', 'no', 'pas parallèles'], marks: 1.5, answer: <><F>3/4 = 0,75</F> et <F>4/6 ≈ 0,67</F> : les rapports diffèrent, les droites ne sont pas parallèles.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'Exercice 2',
            marks: 7,
            lead: 'Dans chaque ligne, <F>(MN) ∥ (BC)</F>. Complétez la case <F>AN</F> (1 point par case), puis répondez aux deux questions.',
            table: {
                head: ['AB', 'AC', 'AM', 'AN'],
                rows: [
                    ['6', '9', '4', { id: 's2r1', label: 'AN ligne 1', accept: ['6'], target: '6', marks: 1, answer: <><F>AN = 9 × 4/6 = 6</F>.</> }],
                    ['10', '12', '6', { id: 's2r2', label: 'AN ligne 2', accept: ['7.2', '7,2', '36/5'], target: '7.2', marks: 1, answer: <><F>AN = 12 × 6/10 = 7,2</F>.</> }],
                    ['8', '12', '2', { id: 's2r3', label: 'AN ligne 3', accept: ['3'], target: '3', marks: 1, answer: <><F>AN = 12 × 2/8 = 3</F>.</> }],
                ],
            },
            questions: [
                {
                    prompt: <>Quel est le rapport de réduction <F>k = AM/AB</F> de la première ligne ?</>,
                    fields: [{ id: 's2q1', label: 'k', accept: ['2/3', '0.67', '0,67'], marks: 1.5, answer: <><F>k = 4/6 = 2/3</F>.</> }],
                },
                {
                    prompt: <>Dans la deuxième ligne, <F>BC = 15</F>. Combien vaut <F>MN</F> ?</>,
                    fields: [{ id: 's2q2', label: 'MN', accept: ['9'], target: '9', marks: 2.5, answer: <><F>k = 6/10 = 0,6</F> et <F>MN = 15 × 0,6 = 9</F>.</> }],
                },
            ],
        },
        {
            n: 3,
            title: 'Exercice 3',
            marks: 7,
            lead: 'Répondez aux trois questions.',
            questions: [
                {
                    prompt: <>Dans le triangle <F>ABC</F> : <F>AB = 5</F>, <F>BC = 10</F>, <F>AM = 3</F> et <F>(MN) ∥ (BC)</F>. Combien vaut <F>MN</F> ?</>,
                    fields: [{ id: 's3q1', label: 'MN', accept: ['6'], target: '6', marks: 2, answer: <><F>AM/AB = 3/5</F> et <F>MN = 10 × 3/5 = 6</F>.</> }],
                },
                {
                    prompt: <>Dans le triangle <F>ABC</F> : <F>AB = 7</F>, <F>AC = 14</F>, <F>AM = 3</F>, <F>AN = 6</F>. Les droites <F>(MN)</F> et <F>(BC)</F> sont-elles parallèles ?</>,
                    fields: [{ id: 's3q2', label: 'Réponse', accept: ['oui', 'yes', 'parallèles'], marks: 2, answer: <><F>3/7</F> et <F>6/14 = 3/7</F> : les rapports sont égaux, donc <F>(MN) ∥ (BC)</F>.</> }],
                },
                {
                    prompt: <>Justifiez : <F>M</F> est le milieu de <F>[AB]</F> et <F>N</F> le milieu de <F>[AC]</F>. Quel est le rapport <F>MN/BC</F> ? Donnez la fraction.</>,
                    fields: [{ id: 's3q3', label: 'Rapport', accept: ['1/2', '0.5', '0,5'], marks: 3, answer: <><F>AM/AB = 1/2</F>, donc d’après Thalès <F>MN/BC = 1/2</F>, et <F>(MN)</F> est parallèle à <F>(BC)</F>.</> }],
                },
            ],
        },
    ],
};

const en: Exam = {
    title: 'Small exam — Thales’ theorem',
    fact: 'Mathematics · Unit 6 · Thales’ theorem',
    duration: '30 minutes',
    total: 20,
    intro: 'Three exercises the way a school paper sets them, with marks on every question. Answer everything, then press “Mark the exam” to see your score and the model answers. There are no hints and no checking as you go here.',
    sections: [
        {
            n: 1,
            title: 'Exercise 1',
            marks: 6,
            lead: 'Answer the four questions (1.5 marks each).',
            questions: [
                {
                    prompt: <>In triangle <F>ABC</F>: <F>AB = 6</F> and <span className="app-end"><F>AC = 9</F>.</span> <F>M</F> is on <F>[AB]</F> with <F>AM = 2</F>, and <F>(MN) ∥ (BC)</F>. What is <F>AN</F>?</>,
                    fields: [{ id: 's1q1', label: 'AN', accept: ['3'], target: '3', marks: 1.5, answer: <><F>AM/AB = 2/6 = 1/3</F> and <F>AN = 9 × 1/3 = 3</F>.</> }],
                },
                {
                    prompt: <>In triangle <F>ABC</F>: <F>AB = 8</F> and <F>BC = 12</F>. <F>M</F> is on <F>[AB]</F> with <F>AM = 6</F>, and <F>(MN) ∥ (BC)</F>. What is <F>MN</F>?</>,
                    fields: [{ id: 's1q2', label: 'MN', accept: ['9'], target: '9', marks: 1.5, answer: <><F>AM/AB = 6/8 = 3/4</F> and <F>MN = 12 × 3/4 = 9</F>.</> }],
                },
                {
                    prompt: <>In triangle <F>ABC</F>: <F>AB = 5</F> and <F>AC = 7</F>. <F>AM = 2.5</F> and <F>AN = 3.5</F>. Are the lines <F>(MN)</F> and <F>(BC)</F> parallel?</>,
                    fields: [{ id: 's1q3', label: 'Answer', accept: ['yes', 'oui', 'parallel'], marks: 1.5, answer: <><F>2.5/5 = 0.5</F> and <F>3.5/7 = 0.5</F>: the ratios are equal and the points are in order, so <F>(MN) ∥ (BC)</F>.</> }],
                },
                {
                    prompt: <>In triangle <F>ABC</F>: <F>AB = 4</F>, <F>AC = 6</F>, <F>AM = 3</F>, <F>AN = 4</F>. Are the lines <F>(MN)</F> and <F>(BC)</F> parallel?</>,
                    fields: [{ id: 's1q4', label: 'Answer', accept: ['no', 'non', 'not parallel'], marks: 1.5, answer: <><F>3/4 = 0.75</F> and <F>4/6 ≈ 0.67</F>: the ratios differ, so the lines are not parallel.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'Exercise 2',
            marks: 7,
            lead: 'In every row <F>(MN) ∥ (BC)</F>. Fill in the <F>AN</F> cell (1 mark each), then answer the two questions.',
            table: {
                head: ['AB', 'AC', 'AM', 'AN'],
                rows: [
                    ['6', '9', '4', { id: 's2r1', label: 'AN row 1', accept: ['6'], target: '6', marks: 1, answer: <><F>AN = 9 × 4/6 = 6</F>.</> }],
                    ['10', '12', '6', { id: 's2r2', label: 'AN row 2', accept: ['7.2', '7,2', '36/5'], target: '7.2', marks: 1, answer: <><F>AN = 12 × 6/10 = 7.2</F>.</> }],
                    ['8', '12', '2', { id: 's2r3', label: 'AN row 3', accept: ['3'], target: '3', marks: 1, answer: <><F>AN = 12 × 2/8 = 3</F>.</> }],
                ],
            },
            questions: [
                {
                    prompt: <>What is the scale factor <F>k = AM/AB</F> in the first row?</>,
                    fields: [{ id: 's2q1', label: 'k', accept: ['2/3', '0.67', '0,67'], marks: 1.5, answer: <><F>k = 4/6 = 2/3</F>.</> }],
                },
                {
                    prompt: <>In the second row, <F>BC = 15</F>. What is <F>MN</F>?</>,
                    fields: [{ id: 's2q2', label: 'MN', accept: ['9'], target: '9', marks: 2.5, answer: <><F>k = 6/10 = 0.6</F> and <F>MN = 15 × 0.6 = 9</F>.</> }],
                },
            ],
        },
        {
            n: 3,
            title: 'Exercise 3',
            marks: 7,
            lead: 'Answer the three questions.',
            questions: [
                {
                    prompt: <>In triangle <F>ABC</F>: <F>AB = 5</F>, <F>BC = 10</F>, <F>AM = 3</F> and <F>(MN) ∥ (BC)</F>. What is <F>MN</F>?</>,
                    fields: [{ id: 's3q1', label: 'MN', accept: ['6'], target: '6', marks: 2, answer: <><F>AM/AB = 3/5</F> and <F>MN = 10 × 3/5 = 6</F>.</> }],
                },
                {
                    prompt: <>In triangle <F>ABC</F>: <F>AB = 7</F>, <F>AC = 14</F>, <F>AM = 3</F>, <F>AN = 6</F>. Are the lines <F>(MN)</F> and <F>(BC)</F> parallel?</>,
                    fields: [{ id: 's3q2', label: 'Answer', accept: ['yes', 'oui', 'parallel'], marks: 2, answer: <><F>3/7</F> and <F>6/14 = 3/7</F>: the ratios are equal, so <F>(MN) ∥ (BC)</F>.</> }],
                },
                {
                    prompt: <>Explain: <F>M</F> is the midpoint of <F>[AB]</F> and <F>N</F> the midpoint of <F>[AC]</F>. What is the ratio <F>MN/BC</F>? Give the fraction.</>,
                    fields: [{ id: 's3q3', label: 'Ratio', accept: ['1/2', '0.5', '0,5'], marks: 3, answer: <><F>AM/AB = 1/2</F>, so by Thales <F>MN/BC = 1/2</F>, and <F>(MN)</F> is parallel to <F>(BC)</F>.</> }],
                },
            ],
        },
    ],
};

export const m6Exam = { ar, fr, en };
