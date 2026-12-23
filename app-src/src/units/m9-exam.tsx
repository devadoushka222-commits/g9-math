import React from 'react';
import { F } from '../lesson';
import { Exam } from '../exam';

/* Mathematics unit 9, a school-style mini exam: three exercises, 20 marks, 30 minutes. */

const ar: Exam = {
    title: 'امتحان صغير — جملة معادلتين',
    fact: 'رياضيات · الوحدة 9 · جملة معادلتين',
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
                    prompt: <>حلّ الجملة <F>x + y = 7</F> و <F>x − y = 1</F>. ما قيمة <F>x</F>؟</>,
                    fields: [{ id: 's1q1', label: 'x', accept: ['4', 'اربعة', 'أربعة', '٤'], target: '4', marks: 1.5, answer: <>بالجمع: <F>2x = 8</F> إذن <F>x = 4</F>، ومنه <F>y = 3</F>.</> }],
                },
                {
                    prompt: <>حلّ الجملة <F>2x + y = 11</F> و <F>3x − y = 9</F>. ما قيمة <F>y</F>؟</>,
                    fields: [{ id: 's1q2', label: 'y', accept: ['3', 'ثلاثة', '٣'], target: '3', marks: 1.5, answer: <>بالجمع: <F>5x = 20</F> إذن <F>x = 4</F>، ومن الأولى <F>y = 11 − 8 = 3</F>.</> }],
                },
                {
                    prompt: <>حلّ الجملة <F>y = 2x</F> و <F>x + y = 9</F>. ما قيمة <F>y</F>؟</>,
                    fields: [{ id: 's1q3', label: 'y', accept: ['6', 'ستة', '٦'], target: '6', marks: 1.5, answer: <><F>x + 2x = 9</F> إذن <F>x = 3</F> و <F>y = 6</F>.</> }],
                },
                {
                    prompt: <>الجملة <F>y = 2x + 1</F> و <F>y = 2x − 3</F>. ما عدد حلولها؟</>,
                    fields: [{ id: 's1q4', label: 'عدد الحلول', accept: ['0', 'صفر', 'لا حل', 'لايوجد حل'], target: '0', marks: 1.5, answer: <>الميل نفسه <F>2</F>، فالمستقيمان متوازيان ولا يتقاطعان، فالجملة لا حل لها.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'التمرين الثاني',
            marks: 7,
            lead: 'أكمل خانتَي الحل في كل صف (علامة لكل خانة)، ثم أجب عن السؤال بعده.',
            table: {
                head: ['الجملة', 'x', 'y'],
                rows: [
                    ['x + y = 10 ; x − y = 2', { id: 's2r1x', label: 'x صف 1', accept: ['6'], target: '6', marks: 1, answer: <><F>2x = 12</F> إذن <F>x = 6</F>.</> }, { id: 's2r1y', label: 'y صف 1', accept: ['4'], target: '4', marks: 1, answer: <><F>y = 10 − 6 = 4</F>.</> }],
                    ['2x + y = 7 ; x − y = 2', { id: 's2r2x', label: 'x صف 2', accept: ['3'], target: '3', marks: 1, answer: <><F>3x = 9</F> إذن <F>x = 3</F>.</> }, { id: 's2r2y', label: 'y صف 2', accept: ['1'], target: '1', marks: 1, answer: <><F>y = 3 − 2 = 1</F>.</> }],
                    ['3x + 2y = 12 ; x = 2', { id: 's2r3x', label: 'x صف 3', accept: ['2'], target: '2', marks: 1, answer: <><F>x = 2</F> معطى في المعادلة الثانية.</> }, { id: 's2r3y', label: 'y صف 3', accept: ['3'], target: '3', marks: 1, answer: <><F>6 + 2y = 12</F> إذن <F>2y = 6</F> و <F>y = 3</F>.</> }],
                ],
            },
            questions: [
                {
                    prompt: <>أي الجمل الثلاث حلّها الزوج <F>(3 ; 1)</F>؟</>,
                    fields: [{ id: 's2q1', label: 'الجواب', accept: ['الثانية', 'الثانيه', '2', 'الثاني'], target: '2', marks: 1, answer: <>الثانية: <F>2 × 3 + 1 = 7</F> و <F>3 − 1 = 2</F>.</> }],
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
                    prompt: <>ثمن <F>4</F> أقلام و <F>3</F> دفاتر <F>26</F> دولاراً، وثمن قلم ودفتر معاً <F>7</F> دولارات. ما ثمن القلم الواحد؟</>,
                    fields: [{ id: 's3q1', label: 'القلم', accept: ['5', 'خمسة', '٥'], target: '5', marks: 3, answer: <>الجملة <F>4p + 3c = 26</F> و <F>p + c = 7</F>. من الثانية <F>c = 7 − p</F>، وبالتعويض <F>4p + 21 − 3p = 26</F> إذن <F>p = 5</F> دولارات.</> }],
                },
                {
                    prompt: <>حلّ الجملة <F>2x + 3y = 12</F> و <F>x − y = 1</F>. ما قيمة <F>x</F>؟</>,
                    fields: [{ id: 's3q2', label: 'x', accept: ['3', 'ثلاثة'], target: '3', marks: 2, answer: <><F>x = y + 1</F>، وبالتعويض <F>2y + 2 + 3y = 12</F> إذن <F>y = 2</F> و <F>x = 3</F>.</> }],
                },
                {
                    prompt: <>برّر: جملة معادلتاها مستقيمان متوازيان. ما عدد حلولها؟ اكتب العدد.</>,
                    fields: [{ id: 's3q3', label: 'عدد الحلول', accept: ['0', 'صفر', 'لا حل'], target: '0', marks: 2, answer: <>صفر. المستقيمان المتوازيان لا يتقاطعان، فلا يوجد زوج يحقق المعادلتين معاً.</> }],
                },
            ],
        },
    ],
};

const fr: Exam = {
    title: 'Petit examen — Système d’équations',
    fact: 'Mathématiques · Unité 9 · Système d’équations',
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
                    prompt: <>Résolvez le système <F>x + y = 7</F> et <F>x − y = 1</F>. Combien vaut <F>x</F> ?</>,
                    fields: [{ id: 's1q1', label: 'x', accept: ['4', 'quatre'], target: '4', marks: 1.5, answer: <>Par addition : <F>2x = 8</F>, donc <F>x = 4</F>, puis <F>y = 3</F>.</> }],
                },
                {
                    prompt: <>Résolvez le système <F>2x + y = 11</F> et <F>3x − y = 9</F>. Combien vaut <F>y</F> ?</>,
                    fields: [{ id: 's1q2', label: 'y', accept: ['3', 'trois'], target: '3', marks: 1.5, answer: <>Par addition : <F>5x = 20</F>, donc <F>x = 4</F>, puis <F>y = 11 − 8 = 3</F>.</> }],
                },
                {
                    prompt: <>Résolvez le système <F>y = 2x</F> et <F>x + y = 9</F>. Combien vaut <F>y</F> ?</>,
                    fields: [{ id: 's1q3', label: 'y', accept: ['6', 'six'], target: '6', marks: 1.5, answer: <><F>x + 2x = 9</F>, donc <F>x = 3</F> et <F>y = 6</F>.</> }],
                },
                {
                    prompt: <>Le système <F>y = 2x + 1</F> et <F>y = 2x − 3</F>. Combien a-t-il de solutions ?</>,
                    fields: [{ id: 's1q4', label: 'Solutions', accept: ['0', 'zéro', 'aucune'], target: '0', marks: 1.5, answer: <>Même coefficient directeur <F>2</F> : les droites sont parallèles et ne se coupent pas, le système n’a aucune solution.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'Exercice 2',
            marks: 7,
            lead: 'Complétez les deux cases de solution de chaque ligne (1 point par case), puis répondez à la question.',
            table: {
                head: ['Système', 'x', 'y'],
                rows: [
                    ['x + y = 10 ; x − y = 2', { id: 's2r1x', label: 'x ligne 1', accept: ['6'], target: '6', marks: 1, answer: <><F>2x = 12</F>, donc <F>x = 6</F>.</> }, { id: 's2r1y', label: 'y ligne 1', accept: ['4'], target: '4', marks: 1, answer: <><F>y = 10 − 6 = 4</F>.</> }],
                    ['2x + y = 7 ; x − y = 2', { id: 's2r2x', label: 'x ligne 2', accept: ['3'], target: '3', marks: 1, answer: <><F>3x = 9</F>, donc <F>x = 3</F>.</> }, { id: 's2r2y', label: 'y ligne 2', accept: ['1'], target: '1', marks: 1, answer: <><F>y = 3 − 2 = 1</F>.</> }],
                    ['3x + 2y = 12 ; x = 2', { id: 's2r3x', label: 'x ligne 3', accept: ['2'], target: '2', marks: 1, answer: <><F>x = 2</F> est donné par la seconde équation.</> }, { id: 's2r3y', label: 'y ligne 3', accept: ['3'], target: '3', marks: 1, answer: <><F>6 + 2y = 12</F>, donc <F>2y = 6</F> et <F>y = 3</F>.</> }],
                ],
            },
            questions: [
                {
                    prompt: <>Lequel des trois systèmes a pour solution le couple <F>(3 ; 1)</F> ?</>,
                    fields: [{ id: 's2q1', label: 'Réponse', accept: ['le deuxieme', 'deuxieme', '2'], target: '2', marks: 1, answer: <>Le deuxième : <F>2 × 3 + 1 = 7</F> et <F>3 − 1 = 2</F>.</> }],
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
                    prompt: <>Quatre stylos et trois cahiers coûtent <F>26</F> dollars, et un stylo avec un cahier coûtent <F>7</F> dollars. Combien coûte un stylo ?</>,
                    fields: [{ id: 's3q1', label: 'Stylo', accept: ['5', 'cinq'], target: '5', marks: 3, answer: <>Le système <F>4p + 3c = 26</F> et <F>p + c = 7</F>. De la seconde, <F>c = 7 − p</F>, et en remplaçant <F>4p + 21 − 3p = 26</F>, donc <F>p = 5</F> dollars.</> }],
                },
                {
                    prompt: <>Résolvez le système <F>2x + 3y = 12</F> et <F>x − y = 1</F>. Combien vaut <F>x</F> ?</>,
                    fields: [{ id: 's3q2', label: 'x', accept: ['3', 'trois'], target: '3', marks: 2, answer: <><F>x = y + 1</F>, et en remplaçant <F>2y + 2 + 3y = 12</F>, donc <F>y = 2</F> et <F>x = 3</F>.</> }],
                },
                {
                    prompt: <>Justifiez : un système dont les deux droites sont parallèles. Combien a-t-il de solutions ? Donnez le nombre.</>,
                    fields: [{ id: 's3q3', label: 'Solutions', accept: ['0', 'zéro', 'aucune'], target: '0', marks: 2, answer: <>Aucune. Des droites parallèles ne se coupent pas : aucun couple ne vérifie les deux équations à la fois.</> }],
                },
            ],
        },
    ],
};

const en: Exam = {
    title: 'Small exam — Systems of equations',
    fact: 'Mathematics · Unit 9 · Systems of equations',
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
                    prompt: <>Solve the system <F>x + y = 7</F> and <F>x − y = 1</F>. What is <F>x</F>?</>,
                    fields: [{ id: 's1q1', label: 'x', accept: ['4', 'four'], target: '4', marks: 1.5, answer: <>Adding: <F>2x = 8</F>, so <F>x = 4</F>, then <F>y = 3</F>.</> }],
                },
                {
                    prompt: <>Solve the system <F>2x + y = 11</F> and <F>3x − y = 9</F>. What is <F>y</F>?</>,
                    fields: [{ id: 's1q2', label: 'y', accept: ['3', 'three'], target: '3', marks: 1.5, answer: <>Adding: <F>5x = 20</F>, so <F>x = 4</F>, then <F>y = 11 − 8 = 3</F>.</> }],
                },
                {
                    prompt: <>Solve the system <F>y = 2x</F> and <F>x + y = 9</F>. What is <F>y</F>?</>,
                    fields: [{ id: 's1q3', label: 'y', accept: ['6', 'six'], target: '6', marks: 1.5, answer: <><F>x + 2x = 9</F>, so <F>x = 3</F> and <F>y = 6</F>.</> }],
                },
                {
                    prompt: <>The system <F>y = 2x + 1</F> and <F>y = 2x − 3</F>. How many solutions does it have?</>,
                    fields: [{ id: 's1q4', label: 'Solutions', accept: ['0', 'zero', 'none'], target: '0', marks: 1.5, answer: <>Same gradient <F>2</F>: the lines are parallel and never meet, so the system has no solution.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'Exercise 2',
            marks: 7,
            lead: 'Fill in the two solution cells of each row (1 mark each), then answer the question.',
            table: {
                head: ['System', 'x', 'y'],
                rows: [
                    ['x + y = 10 ; x − y = 2', { id: 's2r1x', label: 'x row 1', accept: ['6'], target: '6', marks: 1, answer: <><F>2x = 12</F>, so <F>x = 6</F>.</> }, { id: 's2r1y', label: 'y row 1', accept: ['4'], target: '4', marks: 1, answer: <><F>y = 10 − 6 = 4</F>.</> }],
                    ['2x + y = 7 ; x − y = 2', { id: 's2r2x', label: 'x row 2', accept: ['3'], target: '3', marks: 1, answer: <><F>3x = 9</F>, so <F>x = 3</F>.</> }, { id: 's2r2y', label: 'y row 2', accept: ['1'], target: '1', marks: 1, answer: <><F>y = 3 − 2 = 1</F>.</> }],
                    ['3x + 2y = 12 ; x = 2', { id: 's2r3x', label: 'x row 3', accept: ['2'], target: '2', marks: 1, answer: <><F>x = 2</F> is given by the second equation.</> }, { id: 's2r3y', label: 'y row 3', accept: ['3'], target: '3', marks: 1, answer: <><F>6 + 2y = 12</F>, so <F>2y = 6</F> and <F>y = 3</F>.</> }],
                ],
            },
            questions: [
                {
                    prompt: <>Which of the three systems has the pair <F>(3 ; 1)</F> as its solution?</>,
                    fields: [{ id: 's2q1', label: 'Answer', accept: ['the second', 'second', '2'], target: '2', marks: 1, answer: <>The second: <F>2 × 3 + 1 = 7</F> and <F>3 − 1 = 2</F>.</> }],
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
                    prompt: <>Four pens and three notebooks cost <F>26</F> dollars, and one pen with one notebook costs <F>7</F> dollars. How much is one pen?</>,
                    fields: [{ id: 's3q1', label: 'Pen', accept: ['5', 'five'], target: '5', marks: 3, answer: <>The system <F>4p + 3c = 26</F> and <F>p + c = 7</F>. From the second, <F>c = 7 − p</F>, and substituting gives <F>4p + 21 − 3p = 26</F>, so <F>p = 5</F> dollars.</> }],
                },
                {
                    prompt: <>Solve the system <F>2x + 3y = 12</F> and <F>x − y = 1</F>. What is <F>x</F>?</>,
                    fields: [{ id: 's3q2', label: 'x', accept: ['3', 'three'], target: '3', marks: 2, answer: <><F>x = y + 1</F>, and substituting gives <F>2y + 2 + 3y = 12</F>, so <F>y = 2</F> and <F>x = 3</F>.</> }],
                },
                {
                    prompt: <>Explain: a system whose two lines are parallel. How many solutions does it have? Give the number.</>,
                    fields: [{ id: 's3q3', label: 'Solutions', accept: ['0', 'zero', 'none'], target: '0', marks: 2, answer: <>None. Parallel lines never meet, so no pair satisfies both equations at once.</> }],
                },
            ],
        },
    ],
};

export const m9Exam = { ar, fr, en };
