import React from 'react';
import { F } from '../lesson';
import { Exam } from '../exam';

/* Mathematics unit 2, a school-style mini exam: three exercises, 20 marks, 30 minutes. */

const ar: Exam = {
    title: 'امتحان صغير — التعابير الجبرية',
    fact: 'رياضيات · الوحدة 2 · التعابير الجبرية',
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
                    prompt: <><span className="app-end"><F>P(x) = (x²−1)(x+4) − x³</F>.</span> ما درجة كثير الحدود <F>P</F>؟</>,
                    fields: [{ id: 's1q1', label: 'الدرجة', accept: ['2', 'اثنان', '٢'], target: '2', marks: 1.5, answer: <><F>(x²−1)(x+4) = x³ + 4x² − x − 4</F>، وبالطرح <F>P(x) = 4x² − x − 4</F>، فالحد <F>x³</F> تلاشى والدرجة <F>2</F>.</> }],
                },
                {
                    prompt: <><span className="app-end"><F>P(x) = 2x² − 3x + 1</F>.</span> احسب القيمة العددية <F>P(−2)</F>.</>,
                    fields: [{ id: 's1q2', label: 'P(−2)', accept: ['15'], target: '15', marks: 1.5, answer: <><F>P(−2) = 2(4) − 3(−2) + 1 = 8 + 6 + 1 = 15</F>.</> }],
                },
                {
                    prompt: <>أحد جذري <F>P(x) = x² − 5x + 6</F> هو <span className="app-end"><F>2</F>.</span> ما الجذر الآخر؟</>,
                    fields: [{ id: 's1q3', label: 'الجذر الآخر', accept: ['3', 'ثلاثة', '٣'], target: '3', marks: 1.5, answer: <><F>P(x) = (x−2)(x−3)</F>، فالجذر الآخر <F>3</F>؛ وتحقق <F>P(3) = 9 − 15 + 6 = 0</F>.</> }],
                },
                {
                    prompt: <><span className="app-end"><F>(2x−8)/(x−1) = 0</F>.</span> حلّ هذه المعادلة.</>,
                    fields: [{ id: 's1q4', label: 'x', accept: ['4', 'اربعة', 'أربعة', '٤'], target: '4', marks: 1.5, answer: <><F>2x − 8 = 0</F> إذن <F>x = 4</F>، والمقام <F>4 − 1 = 3 ≠ 0</F> فالحل مقبول.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'التمرين الثاني',
            marks: 7,
            lead: <>ليكن <span className="app-end"><F>P(x) = x² − 3x + 2</F>.</span> أكمل الجدول (علامة لكل خانة)، ثم أجب عن السؤالين.</>,
            table: {
                head: ['x', '0', '1', '2', '3'],
                rows: [['P(x)', { id: 's2c1', label: 'P(0)', accept: ['2'], target: '2', marks: 1, answer: <><F>P(0) = 0 − 0 + 2 = 2</F>.</> }, { id: 's2c2', label: 'P(1)', accept: ['0'], target: '0', marks: 1, answer: <><F>P(1) = 1 − 3 + 2 = 0</F>.</> }, { id: 's2c3', label: 'P(2)', accept: ['0'], target: '0', marks: 1, answer: <><F>P(2) = 4 − 6 + 2 = 0</F>.</> }, { id: 's2c4', label: 'P(3)', accept: ['2'], target: '2', marks: 1, answer: <><F>P(3) = 9 − 9 + 2 = 2</F>.</> }]],
            },
            questions: [
                {
                    prompt: <>ما جذرا كثير الحدود <F>P</F>؟ (اكتب العددين)</>,
                    fields: [
                        { id: 's2q1a', label: 'الجذر الأول', accept: ['1', 'واحد', '١'], target: '1', marks: 1, answer: <><F>P(1) = 0</F>، فـ <F>1</F> جذر.</> },
                        { id: 's2q1b', label: 'الجذر الثاني', accept: ['2', 'اثنان', '٢'], target: '2', marks: 1, answer: <><F>P(2) = 0</F>، فـ <F>2</F> جذر. و <F>P(x) = (x−1)(x−2)</F>.</> },
                    ],
                },
                {
                    prompt: <>احسب <span className="app-end"><F>P(4)</F>.</span></>,
                    fields: [{ id: 's2q2', label: 'P(4)', accept: ['6'], target: '6', marks: 1, answer: <><F>P(4) = 16 − 12 + 2 = 6</F>.</> }],
                },
            ],
        },
        {
            n: 3,
            title: 'التمرين الثالث',
            marks: 7,
            lead: <>أجب عن الأسئلة الثلاثة.</>,
            questions: [
                {
                    prompt: <>انشر وبسّط: <span className="app-end"><F>(x+4)² − (x−1)(x+2)</F>.</span></>,
                    fields: [{ id: 's3q1', label: 'التعبير المبسّط', accept: ['7x+18', '18+7x'], marks: 3, answer: <><F>(x+4)² = x² + 8x + 16</F> و <F>(x−1)(x+2) = x² + x − 2</F>، وبالطرح <F>7x + 18</F>.</> }],
                },
                {
                    prompt: <>حلّ <span className="app-end"><F>A(x) = 0</F></span> حيث <span className="app-end"><F>A(x) = 3x − 7</F>.</span></>,
                    fields: [{ id: 's3q2', label: 'x', accept: ['7/3'], marks: 2, answer: <><F>3x − 7 = 0</F> إذن <span className="app-end"><F>x = 7/3</F>.</span></> }],
                },
                {
                    prompt: <>برّر: هل العدد <F>3</F> جذر لكثير الحدود <span className="app-end"><F>x² − 2x − 3</F>؟</span> اكتب: نعم أو لا.</>,
                    fields: [{ id: 's3q3', label: 'الجواب', accept: ['نعم', 'yes', 'oui'], marks: 2, answer: <><F>9 − 6 − 3 = 0</F>، فالقيمة معدومة و <F>3</F> جذر.</> }],
                },
            ],
        },
    ],
};

const fr: Exam = {
    title: 'Petit examen — Expressions algébriques',
    fact: 'Mathématiques · Unité 2 · Expressions algébriques',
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
                    prompt: <><span className="app-end"><F>P(x) = (x²−1)(x+4) − x³</F>.</span> Quel est le degré du polynôme <F>P</F> ?</>,
                    fields: [{ id: 's1q1', label: 'Degré', accept: ['2', 'deux'], target: '2', marks: 1.5, answer: <><F>(x²−1)(x+4) = x³ + 4x² − x − 4</F>, puis en soustrayant <F>P(x) = 4x² − x − 4</F> : le terme <F>x³</F> disparaît, le degré est <F>2</F>.</> }],
                },
                {
                    prompt: <><span className="app-end"><F>P(x) = 2x² − 3x + 1</F>.</span> Calculez <F>P(−2)</F>.</>,
                    fields: [{ id: 's1q2', label: 'P(−2)', accept: ['15'], target: '15', marks: 1.5, answer: <><F>P(−2) = 2(4) − 3(−2) + 1 = 8 + 6 + 1 = 15</F>.</> }],
                },
                {
                    prompt: <>Une racine de <F>P(x) = x² − 5x + 6</F> est <span className="app-end"><F>2</F>.</span> Quelle est l’autre racine ?</>,
                    fields: [{ id: 's1q3', label: 'Autre racine', accept: ['3', 'trois'], target: '3', marks: 1.5, answer: <><F>P(x) = (x−2)(x−3)</F>, l’autre racine est <F>3</F> ; vérification <F>P(3) = 9 − 15 + 6 = 0</F>.</> }],
                },
                {
                    prompt: <><span className="app-end"><F>(2x−8)/(x−1) = 0</F>.</span> Résolvez cette équation.</>,
                    fields: [{ id: 's1q4', label: 'x', accept: ['4', 'quatre'], target: '4', marks: 1.5, answer: <><F>2x − 8 = 0</F> donc <F>x = 4</F>, et le dénominateur <F>4 − 1 = 3 ≠ 0</F> : la solution est acceptée.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'Exercice 2',
            marks: 7,
            lead: <>Soit <span className="app-end"><F>P(x) = x² − 3x + 2</F>.</span> Complétez le tableau (1 point par case), puis répondez aux deux questions.</>,
            table: {
                head: ['x', '0', '1', '2', '3'],
                rows: [['P(x)', { id: 's2c1', label: 'P(0)', accept: ['2'], target: '2', marks: 1, answer: <><F>P(0) = 0 − 0 + 2 = 2</F>.</> }, { id: 's2c2', label: 'P(1)', accept: ['0'], target: '0', marks: 1, answer: <><F>P(1) = 1 − 3 + 2 = 0</F>.</> }, { id: 's2c3', label: 'P(2)', accept: ['0'], target: '0', marks: 1, answer: <><F>P(2) = 4 − 6 + 2 = 0</F>.</> }, { id: 's2c4', label: 'P(3)', accept: ['2'], target: '2', marks: 1, answer: <><F>P(3) = 9 − 9 + 2 = 2</F>.</> }]],
            },
            questions: [
                {
                    prompt: <>Quelles sont les deux racines de <F>P</F> ?</>,
                    fields: [
                        { id: 's2q1a', label: 'Première racine', accept: ['1', 'un'], target: '1', marks: 1, answer: <><F>P(1) = 0</F>, donc <F>1</F> est racine.</> },
                        { id: 's2q1b', label: 'Deuxième racine', accept: ['2', 'deux'], target: '2', marks: 1, answer: <><F>P(2) = 0</F>, donc <F>2</F> est racine, et <F>P(x) = (x−1)(x−2)</F>.</> },
                    ],
                },
                {
                    prompt: <>Calculez <span className="app-end"><F>P(4)</F>.</span></>,
                    fields: [{ id: 's2q2', label: 'P(4)', accept: ['6'], target: '6', marks: 1, answer: <><F>P(4) = 16 − 12 + 2 = 6</F>.</> }],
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
                    prompt: <>Développez et réduisez : <span className="app-end"><F>(x+4)² − (x−1)(x+2)</F>.</span></>,
                    fields: [{ id: 's3q1', label: 'Expression réduite', accept: ['7x+18', '18+7x'], marks: 3, answer: <><F>(x+4)² = x² + 8x + 16</F> et <F>(x−1)(x+2) = x² + x − 2</F> ; en soustrayant, on obtient <F>7x + 18</F>.</> }],
                },
                {
                    prompt: <>Résolvez <span className="app-end"><F>A(x) = 0</F></span> avec <span className="app-end"><F>A(x) = 3x − 7</F>.</span></>,
                    fields: [{ id: 's3q2', label: 'x', accept: ['7/3'], marks: 2, answer: <><F>3x − 7 = 0</F> donc <span className="app-end"><F>x = 7/3</F>.</span></> }],
                },
                {
                    prompt: <>Justifiez : <F>3</F> est-il une racine de <span className="app-end"><F>x² − 2x − 3</F> ?</span> Écrivez : oui ou non.</>,
                    fields: [{ id: 's3q3', label: 'Réponse', accept: ['oui', 'yes'], marks: 2, answer: <><F>9 − 6 − 3 = 0</F> : la valeur est nulle, donc <F>3</F> est bien une racine.</> }],
                },
            ],
        },
    ],
};

const en: Exam = {
    title: 'Small exam — Algebraic expressions',
    fact: 'Mathematics · Unit 2 · Algebraic expressions',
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
                    prompt: <><span className="app-end"><F>P(x) = (x²−1)(x+4) − x³</F>.</span> What is the degree of the polynomial <F>P</F>?</>,
                    fields: [{ id: 's1q1', label: 'Degree', accept: ['2', 'two'], target: '2', marks: 1.5, answer: <><F>(x²−1)(x+4) = x³ + 4x² − x − 4</F>, then subtracting gives <F>P(x) = 4x² − x − 4</F>: the <F>x³</F> term cancels, so the degree is <F>2</F>.</> }],
                },
                {
                    prompt: <><span className="app-end"><F>P(x) = 2x² − 3x + 1</F>.</span> Work out <F>P(−2)</F>.</>,
                    fields: [{ id: 's1q2', label: 'P(−2)', accept: ['15'], target: '15', marks: 1.5, answer: <><F>P(−2) = 2(4) − 3(−2) + 1 = 8 + 6 + 1 = 15</F>.</> }],
                },
                {
                    prompt: <>One root of <F>P(x) = x² − 5x + 6</F> is <span className="app-end"><F>2</F>.</span> What is the other root?</>,
                    fields: [{ id: 's1q3', label: 'Other root', accept: ['3', 'three'], target: '3', marks: 1.5, answer: <><F>P(x) = (x−2)(x−3)</F>, so the other root is <F>3</F>; check <F>P(3) = 9 − 15 + 6 = 0</F>.</> }],
                },
                {
                    prompt: <><span className="app-end"><F>(2x−8)/(x−1) = 0</F>.</span> Solve this equation.</>,
                    fields: [{ id: 's1q4', label: 'x', accept: ['4', 'four'], target: '4', marks: 1.5, answer: <><F>2x − 8 = 0</F>, so <F>x = 4</F>, and the denominator <F>4 − 1 = 3 ≠ 0</F>, so the solution is accepted.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'Exercise 2',
            marks: 7,
            lead: <>Let <span className="app-end"><F>P(x) = x² − 3x + 2</F>.</span> Complete the table (1 mark per cell), then answer the two questions.</>,
            table: {
                head: ['x', '0', '1', '2', '3'],
                rows: [['P(x)', { id: 's2c1', label: 'P(0)', accept: ['2'], target: '2', marks: 1, answer: <><F>P(0) = 0 − 0 + 2 = 2</F>.</> }, { id: 's2c2', label: 'P(1)', accept: ['0'], target: '0', marks: 1, answer: <><F>P(1) = 1 − 3 + 2 = 0</F>.</> }, { id: 's2c3', label: 'P(2)', accept: ['0'], target: '0', marks: 1, answer: <><F>P(2) = 4 − 6 + 2 = 0</F>.</> }, { id: 's2c4', label: 'P(3)', accept: ['2'], target: '2', marks: 1, answer: <><F>P(3) = 9 − 9 + 2 = 2</F>.</> }]],
            },
            questions: [
                {
                    prompt: <>What are the two roots of <F>P</F>?</>,
                    fields: [
                        { id: 's2q1a', label: 'First root', accept: ['1', 'one'], target: '1', marks: 1, answer: <><F>P(1) = 0</F>, so <F>1</F> is a root.</> },
                        { id: 's2q1b', label: 'Second root', accept: ['2', 'two'], target: '2', marks: 1, answer: <><F>P(2) = 0</F>, so <F>2</F> is a root, and <F>P(x) = (x−1)(x−2)</F>.</> },
                    ],
                },
                {
                    prompt: <>Work out <span className="app-end"><F>P(4)</F>.</span></>,
                    fields: [{ id: 's2q2', label: 'P(4)', accept: ['6'], target: '6', marks: 1, answer: <><F>P(4) = 16 − 12 + 2 = 6</F>.</> }],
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
                    prompt: <>Expand and simplify: <span className="app-end"><F>(x+4)² − (x−1)(x+2)</F>.</span></>,
                    fields: [{ id: 's3q1', label: 'Simplified expression', accept: ['7x+18', '18+7x'], marks: 3, answer: <><F>(x+4)² = x² + 8x + 16</F> and <F>(x−1)(x+2) = x² + x − 2</F>; subtracting gives <F>7x + 18</F>.</> }],
                },
                {
                    prompt: <>Solve <span className="app-end"><F>A(x) = 0</F></span> where <span className="app-end"><F>A(x) = 3x − 7</F>.</span></>,
                    fields: [{ id: 's3q2', label: 'x', accept: ['7/3'], marks: 2, answer: <><F>3x − 7 = 0</F>, so <span className="app-end"><F>x = 7/3</F>.</span></> }],
                },
                {
                    prompt: <>Explain: is <F>3</F> a root of <span className="app-end"><F>x² − 2x − 3</F>?</span> Write: yes or no.</>,
                    fields: [{ id: 's3q3', label: 'Answer', accept: ['yes', 'oui'], marks: 2, answer: <><F>9 − 6 − 3 = 0</F>: the value is zero, so <F>3</F> is a root.</> }],
                },
            ],
        },
    ],
};

export const m2Exam = { ar, fr, en };
