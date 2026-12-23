import React from 'react';
import { F } from '../lesson';
import { Exam } from '../exam';

/* Mathematics unit 7, a school-style mini exam: three exercises, 20 marks, 30 minutes. */

const ar: Exam = {
    title: 'امتحان صغير — الهندسة التحليلية',
    fact: 'رياضيات · الوحدة 7 · الهندسة التحليلية',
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
                    prompt: <>ما طول القطعة <F>[AB]</F> حيث <F>A(0 ; 0)</F> و <F>B(3 ; 4)</F>؟</>,
                    fields: [{ id: 's1q1', label: 'الطول', accept: ['5'], target: '5', marks: 1.5, answer: <><F>AB = √(3² + 4²) = √(9 + 16) = √25 = 5</F>.</> }],
                },
                {
                    prompt: <>ما طول القطعة <F>[AB]</F> حيث <F>A(1 ; 1)</F> و <F>B(4 ; 5)</F>؟</>,
                    fields: [{ id: 's1q2', label: 'الطول', accept: ['5'], target: '5', marks: 1.5, answer: <><F>AB = √((4 − 1)² + (5 − 1)²) = √(9 + 16) = √25 = 5</F>.</> }],
                },
                {
                    prompt: <>ما فاصلة منتصف القطعة <F>[AB]</F> حيث <F>A(2 ; 3)</F> و <F>B(6 ; 7)</F>؟</>,
                    fields: [{ id: 's1q3', label: 'الفاصلة', accept: ['4'], target: '4', marks: 1.5, answer: <>فاصلة المنتصف <F>(2 + 6)/2 = 4</F>، فالمنتصف <F>(4 ; 5)</F>.</> }],
                },
                {
                    prompt: <>مستقيم ميله <F>3</F> يمر بالنقطة <F>A(2 ; 1)</F>. ما قيمة <F>p</F> في معادلته <F>y = 3x + p</F>؟</>,
                    fields: [{ id: 's1q4', label: 'p', accept: ['-5', '−5'], target: '-5', marks: 1.5, answer: <><F>y = 3(x − 2) + 1 = 3x − 6 + 1 = 3x − 5</F>، إذن <F>p = −5</F>.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'التمرين الثاني',
            marks: 7,
            lead: 'أكمل الخانات الفارغة (علامة لكل خانة)، ثم أجب عن السؤال بعده.',
            table: {
                head: ['A', 'B', 'طول AB', 'فاصلة المنتصف'],
                rows: [
                    ['(0 ; 0)', '(6 ; 8)', { id: 's2r1l', label: 'طول 1', accept: ['10'], target: '10', marks: 1, answer: <><F>√(36 + 64) = √100 = 10</F>.</> }, { id: 's2r1m', label: 'منتصف 1', accept: ['3'], target: '3', marks: 1, answer: <><F>(0 + 6)/2 = 3</F>.</> }],
                    ['(1 ; 2)', '(4 ; 6)', { id: 's2r2l', label: 'طول 2', accept: ['5'], target: '5', marks: 1, answer: <><F>√(9 + 16) = 5</F>.</> }, { id: 's2r2m', label: 'منتصف 2', accept: ['2.5', '2,5'], target: '2.5', marks: 1, answer: <><F>(1 + 4)/2 = 2,5</F>.</> }],
                    ['(2 ; 3)', '(2 ; 9)', { id: 's2r3l', label: 'طول 3', accept: ['6'], target: '6', marks: 1, answer: <><F>√(0 + 36) = 6</F>.</> }, { id: 's2r3m', label: 'منتصف 3', accept: ['2'], target: '2', marks: 1, answer: <><F>(2 + 2)/2 = 2</F>.</> }],
                ],
            },
            questions: [
                {
                    prompt: <>أي القطع الثلاث موازية لمحور التراتيب؟</>,
                    fields: [{ id: 's2q1', label: 'الجواب', accept: ['الثالثة', '3', 'الثالث', '(2;3)(2;9)', 'الثالثه'], target: '3', marks: 1, answer: <>القطعة الثالثة، لأن طرفيها لهما الفاصلة نفسها <F>2</F>.</> }],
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
                    prompt: <>المستقيم المار بـ <F>A(2 ; 5)</F> وميله <F ltr>−1</F>. هل تنتمي النقطة <F>B(4 ; 3)</F> إليه؟</>,
                    fields: [{ id: 's3q1', label: 'الجواب', accept: ['نعم', 'تنتمي', 'yes', 'oui'], marks: 1, answer: <>المعادلة <F>y = −(x − 2) + 5 = −x + 7</F>، وعند <F>x = 4</F> نجد <F>y = 3</F>، فالنقطة تنتمي.</> }],
                },
                {
                    prompt: <>في معلم متعامد ومتجانس: <F>A(1 ; 1)</F> و <F>B(5 ; 1)</F> و <F>C(5 ; 4)</F>. ما طبيعة المثلث <F>ABC</F>؟</>,
                    fields: [{ id: 's3q2', label: 'الطبيعة', accept: ['قائم في b', 'قائم', 'right', 'قائم الزاويه في b'], marks: 3, answer: <><F>AB = 4</F> و <F>BC = 3</F> و <F>AC = √(16 + 9) = 5</F>، و <F>AC² = AB² + BC²</F>، فالمثلث قائم في <F>B</F>.</> }],
                },
                {
                    prompt: <>ما معادلة المستقيم المار بـ <F>A(1 ; 2)</F> وميله <F>0</F>؟</>,
                    fields: [{ id: 's3q3', label: 'المعادلة', accept: ['y=2', '2'], marks: 3, answer: <>ميله معدوم، فهو أفقي ويمر بترتيب <F>2</F>، فمعادلته <F>y = 2</F>.</> }],
                },
            ],
        },
    ],
};

const fr: Exam = {
    title: 'Petit examen — Géométrie analytique',
    fact: 'Mathématiques · Unité 7 · Géométrie analytique',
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
                    prompt: <>Quelle est la longueur du segment <F>[AB]</F> avec <F>A(0 ; 0)</F> et <F>B(3 ; 4)</F> ?</>,
                    fields: [{ id: 's1q1', label: 'Longueur', accept: ['5'], target: '5', marks: 1.5, answer: <><F>AB = √(3² + 4²) = √(9 + 16) = √25 = 5</F>.</> }],
                },
                {
                    prompt: <>Quelle est la longueur du segment <F>[AB]</F> avec <F>A(1 ; 1)</F> et <F>B(4 ; 5)</F> ?</>,
                    fields: [{ id: 's1q2', label: 'Longueur', accept: ['5'], target: '5', marks: 1.5, answer: <><F>AB = √((4 − 1)² + (5 − 1)²) = √(9 + 16) = √25 = 5</F>.</> }],
                },
                {
                    prompt: <>Quelle est l’abscisse du milieu de <F>[AB]</F> avec <F>A(2 ; 3)</F> et <F>B(6 ; 7)</F> ?</>,
                    fields: [{ id: 's1q3', label: 'Abscisse', accept: ['4'], target: '4', marks: 1.5, answer: <>L’abscisse du milieu est <F>(2 + 6)/2 = 4</F> ; le milieu est <F>(4 ; 5)</F>.</> }],
                },
                {
                    prompt: <>Une droite de coefficient <F>3</F> passe par <F>A(2 ; 1)</F>. Quelle est la valeur de <F>p</F> dans <F>y = 3x + p</F> ?</>,
                    fields: [{ id: 's1q4', label: 'p', accept: ['-5', '−5'], target: '-5', marks: 1.5, answer: <><F>y = 3(x − 2) + 1 = 3x − 6 + 1 = 3x − 5</F>, donc <F>p = −5</F>.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'Exercice 2',
            marks: 7,
            lead: 'Complétez les cases vides (1 point par case), puis répondez à la question.',
            table: {
                head: ['A', 'B', 'Longueur AB', 'Abscisse du milieu'],
                rows: [
                    ['(0 ; 0)', '(6 ; 8)', { id: 's2r1l', label: 'Longueur 1', accept: ['10'], target: '10', marks: 1, answer: <><F>√(36 + 64) = √100 = 10</F>.</> }, { id: 's2r1m', label: 'Milieu 1', accept: ['3'], target: '3', marks: 1, answer: <><F>(0 + 6)/2 = 3</F>.</> }],
                    ['(1 ; 2)', '(4 ; 6)', { id: 's2r2l', label: 'Longueur 2', accept: ['5'], target: '5', marks: 1, answer: <><F>√(9 + 16) = 5</F>.</> }, { id: 's2r2m', label: 'Milieu 2', accept: ['2.5', '2,5'], target: '2.5', marks: 1, answer: <><F>(1 + 4)/2 = 2,5</F>.</> }],
                    ['(2 ; 3)', '(2 ; 9)', { id: 's2r3l', label: 'Longueur 3', accept: ['6'], target: '6', marks: 1, answer: <><F>√(0 + 36) = 6</F>.</> }, { id: 's2r3m', label: 'Milieu 3', accept: ['2'], target: '2', marks: 1, answer: <><F>(2 + 2)/2 = 2</F>.</> }],
                ],
            },
            questions: [
                {
                    prompt: <>Laquelle des trois est parallèle à l’axe des ordonnées ?</>,
                    fields: [{ id: 's2q1', label: 'Réponse', accept: ['la troisieme', '3', 'troisieme', 'la 3'], target: '3', marks: 1, answer: <>La troisième, car ses deux extrémités ont la même abscisse <F>2</F>.</> }],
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
                    prompt: <>La droite passant par <F>A(2 ; 5)</F> a pour coefficient <F ltr>−1</F>. Le point <F>B(4 ; 3)</F> lui appartient-il ?</>,
                    fields: [{ id: 's3q1', label: 'Réponse', accept: ['oui', 'yes', 'appartient'], marks: 1, answer: <>L’équation est <F>y = −(x − 2) + 5 = −x + 7</F> ; pour <F>x = 4</F> on trouve <F>y = 3</F>, le point appartient à la droite.</> }],
                },
                {
                    prompt: <>Dans un repère orthonormé : <F>A(1 ; 1)</F>, <F>B(5 ; 1)</F>, <F>C(5 ; 4)</F>. Quelle est la nature du triangle <F>ABC</F> ?</>,
                    fields: [{ id: 's3q2', label: 'Nature', accept: ['rectangle en b', 'rectangle', 'right'], marks: 3, answer: <><F>AB = 4</F>, <F>BC = 3</F> et <F>AC = √(16 + 9) = 5</F> ; <F>AC² = AB² + BC²</F>, le triangle est rectangle en <F>B</F>.</> }],
                },
                {
                    prompt: <>Quelle est l’équation de la droite passant par <F>A(1 ; 2)</F> de coefficient <F>0</F> ?</>,
                    fields: [{ id: 's3q3', label: 'Équation', accept: ['y=2', '2'], marks: 3, answer: <>Son coefficient est nul : elle est horizontale et passe par l’ordonnée <F>2</F>, donc <F>y = 2</F>.</> }],
                },
            ],
        },
    ],
};

const en: Exam = {
    title: 'Small exam — Coordinate geometry',
    fact: 'Mathematics · Unit 7 · Coordinate geometry',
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
                    prompt: <>What is the length of <F>[AB]</F> with <F>A(0 ; 0)</F> and <F>B(3 ; 4)</F>?</>,
                    fields: [{ id: 's1q1', label: 'Length', accept: ['5'], target: '5', marks: 1.5, answer: <><F>AB = √(3² + 4²) = √(9 + 16) = √25 = 5</F>.</> }],
                },
                {
                    prompt: <>What is the length of <F>[AB]</F> with <F>A(1 ; 1)</F> and <F>B(4 ; 5)</F>?</>,
                    fields: [{ id: 's1q2', label: 'Length', accept: ['5'], target: '5', marks: 1.5, answer: <><F>AB = √((4 − 1)² + (5 − 1)²) = √(9 + 16) = √25 = 5</F>.</> }],
                },
                {
                    prompt: <>What is the x-coordinate of the midpoint of <F>[AB]</F> with <F>A(2 ; 3)</F> and <F>B(6 ; 7)</F>?</>,
                    fields: [{ id: 's1q3', label: 'x', accept: ['4'], target: '4', marks: 1.5, answer: <>The midpoint x-coordinate is <F>(2 + 6)/2 = 4</F>; the midpoint is <F>(4 ; 5)</F>.</> }],
                },
                {
                    prompt: <>A line of gradient <F>3</F> passes through <F>A(2 ; 1)</F>. What is <F>p</F> in <F>y = 3x + p</F>?</>,
                    fields: [{ id: 's1q4', label: 'p', accept: ['-5', '−5'], target: '-5', marks: 1.5, answer: <><F>y = 3(x − 2) + 1 = 3x − 6 + 1 = 3x − 5</F>, so <F>p = −5</F>.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'Exercise 2',
            marks: 7,
            lead: 'Fill in the empty cells (1 mark each), then answer the question.',
            table: {
                head: ['A', 'B', 'Length AB', 'Midpoint x'],
                rows: [
                    ['(0 ; 0)', '(6 ; 8)', { id: 's2r1l', label: 'Length 1', accept: ['10'], target: '10', marks: 1, answer: <><F>√(36 + 64) = √100 = 10</F>.</> }, { id: 's2r1m', label: 'Midpoint 1', accept: ['3'], target: '3', marks: 1, answer: <><F>(0 + 6)/2 = 3</F>.</> }],
                    ['(1 ; 2)', '(4 ; 6)', { id: 's2r2l', label: 'Length 2', accept: ['5'], target: '5', marks: 1, answer: <><F>√(9 + 16) = 5</F>.</> }, { id: 's2r2m', label: 'Midpoint 2', accept: ['2.5', '2,5'], target: '2.5', marks: 1, answer: <><F>(1 + 4)/2 = 2.5</F>.</> }],
                    ['(2 ; 3)', '(2 ; 9)', { id: 's2r3l', label: 'Length 3', accept: ['6'], target: '6', marks: 1, answer: <><F>√(0 + 36) = 6</F>.</> }, { id: 's2r3m', label: 'Midpoint 3', accept: ['2'], target: '2', marks: 1, answer: <><F>(2 + 2)/2 = 2</F>.</> }],
                ],
            },
            questions: [
                {
                    prompt: <>Which of the three is parallel to the y-axis?</>,
                    fields: [{ id: 's2q1', label: 'Answer', accept: ['the third', 'third', '3'], target: '3', marks: 1, answer: <>The third one, because both ends have the same x-coordinate <F>2</F>.</> }],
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
                    prompt: <>The line through <F>A(2 ; 5)</F> has gradient <F ltr>−1</F>. Does <F>B(4 ; 3)</F> lie on it?</>,
                    fields: [{ id: 's3q1', label: 'Answer', accept: ['yes', 'oui', 'it does'], marks: 1, answer: <>The equation is <F>y = −(x − 2) + 5 = −x + 7</F>; for <F>x = 4</F> we get <F>y = 3</F>, so the point lies on the line.</> }],
                },
                {
                    prompt: <>In an orthonormal system: <F>A(1 ; 1)</F>, <F>B(5 ; 1)</F>, <F>C(5 ; 4)</F>. What kind of triangle is <F>ABC</F>?</>,
                    fields: [{ id: 's3q2', label: 'Kind', accept: ['right-angled at b', 'right', 'right angled'], marks: 3, answer: <><F>AB = 4</F>, <F>BC = 3</F> and <F>AC = √(16 + 9) = 5</F>; <F>AC² = AB² + BC²</F>, so the triangle is right-angled at <F>B</F>.</> }],
                },
                {
                    prompt: <>What is the equation of the line through <F>A(1 ; 2)</F> with gradient <F>0</F>?</>,
                    fields: [{ id: 's3q3', label: 'Equation', accept: ['y=2', '2'], marks: 3, answer: <>Its gradient is zero, so it is horizontal through <F>2</F>: <F>y = 2</F>.</> }],
                },
            ],
        },
    ],
};

export const m7Exam = { ar, fr, en };
