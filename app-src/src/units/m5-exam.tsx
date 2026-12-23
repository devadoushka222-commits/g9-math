import React from 'react';
import { F } from '../lesson';
import { Exam } from '../exam';

/* Mathematics unit 5, a school-style mini exam: three exercises, 20 marks, 30 minutes. */

const ar: Exam = {
    title: 'امتحان صغير — المستقيمات في معلم',
    fact: 'رياضيات · الوحدة 5 · المستقيمات في معلم',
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
                    prompt: <>ما ميل المستقيم الذي معادلته <F>y = 3x − 5</F>؟</>,
                    fields: [{ id: 's1q1', label: 'الميل', accept: ['3'], target: '3', marks: 1.5, answer: <>في الصيغة <F>y = mx + p</F>، الميل هو العدد المضروب بـ <F>x</F>: <F>m = 3</F>.</> }],
                },
                {
                    prompt: <>ما ميل المستقيم <F>(AB)</F> حيث <F>A(1 ; 4)</F> و <F>B(3 ; 10)</F>؟</>,
                    fields: [{ id: 's1q2', label: 'الميل', accept: ['3'], target: '3', marks: 1.5, answer: <><F>m = (10 − 4)/(3 − 1) = 6/2 = 3</F>.</> }],
                },
                {
                    prompt: <>هل المستقيمان <F>y = 2x + 1</F> و <F>y = 2x − 7</F> متوازيان؟</>,
                    fields: [{ id: 's1q3', label: 'الجواب', accept: ['نعم', 'متوازيان', 'متوازي', 'yes', 'oui'], marks: 1.5, answer: <>الميلان متساويان <F>2 = 2</F>، فالمستقيمان متوازيان وغير منطبقين لأن <F>p</F> مختلف.</> }],
                },
                {
                    prompt: <>هل المستقيمان <F>y = 3x + 2</F> و <F>y = −(1/3)x + 1</F> متعامدان؟</>,
                    fields: [{ id: 's1q4', label: 'الجواب', accept: ['نعم', 'متعامدان', 'متعامد', 'yes', 'oui'], marks: 1.5, answer: <><F>3 × (−1/3) = −1</F>، فالشرط محقق والمستقيمان متعامدان.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'التمرين الثاني',
            marks: 7,
            lead: 'أكمل الجدول (علامة لكل خانة)، ثم أجب عن السؤال بعده.',
            table: {
                head: ['المعادلة', 'الميل m', 'الجزء المقطوع p'],
                rows: [
                    ['y = 2x + 3', { id: 's2r1m', label: 'ميل y=2x+3', accept: ['2'], target: '2', marks: 1, answer: <>الميل <F>2</F>.</> }, { id: 's2r1p', label: 'p لـ y=2x+3', accept: ['3'], target: '3', marks: 1, answer: <>الجزء المقطوع <F>3</F>.</> }],
                    ['y = −x + 5', { id: 's2r2m', label: 'ميل y=−x+5', accept: ['-1', '−1'], target: '-1', marks: 1, answer: <>الميل <F ltr>−1</F>، لأن معامل <F>x</F> هو <F ltr>−1</F>.</> }, { id: 's2r2p', label: 'p لـ y=−x+5', accept: ['5'], target: '5', marks: 1, answer: <>الجزء المقطوع <F>5</F>.</> }],
                    ['y = 4x', { id: 's2r3m', label: 'ميل y=4x', accept: ['4'], target: '4', marks: 1, answer: <>الميل <F>4</F>.</> }, { id: 's2r3p', label: 'p لـ y=4x', accept: ['0', 'صفر', '٠'], target: '0', marks: 1, answer: <>الجزء المقطوع <F>0</F>، فالمستقيم يمر بالمبدأ.</> }],
                ],
            },
            questions: [
                {
                    prompt: <>أي المستقيمات الثلاثة يمر بمبدأ المعلم <F>O</F>؟</>,
                    fields: [{ id: 's2q1', label: 'الجواب', accept: ['y=4x', '4x', 'y = 4x'], marks: 1, answer: <><F>y = 4x</F> وحده، لأن <F>p = 0</F>.</> }],
                },
            ],
        },
        {
            n: 3,
            title: 'التمرين الثالث',
            marks: 7,
            lead: <>في معلم متعامد ومتجانس، <F>A(2 ; 1)</F> و <F>B(6 ; 5)</F>.</>,
            questions: [
                {
                    prompt: <>معادلة <F>(AB)</F> على الشكل <F>y = x + p</F>. ما قيمة <F>p</F>؟</>,
                    fields: [{ id: 's3q1', label: 'p', accept: ['-1', '−1'], target: '-1', marks: 2, answer: <><F>m = (5 − 1)/(6 − 2) = 1</F>، ثم <F>1 = 2 + p</F> إذن <F>p = −1</F>.</> }],
                },
                {
                    prompt: <>هل تنتمي النقطة <F>C(9 ; 8)</F> إلى المستقيم <F>(AB)</F>؟</>,
                    fields: [{ id: 's3q2', label: 'الجواب', accept: ['نعم', 'yes', 'oui', 'تنتمي'], marks: 1, answer: <><F>9 − 1 = 8</F>، فالنقطة تحقق المعادلة وتنتمي إلى المستقيم.</> }],
                },
                {
                    prompt: <>المستقيم المار بـ <F>A</F> والعمودي على <F>(AB)</F>: ما ميله، وما قيمة <F>p</F> في معادلته؟</>,
                    fields: [
                        { id: 's3q3a', label: 'الميل', accept: ['-1', '−1'], target: '-1', marks: 2, answer: <><F>1 × m′ = −1</F> إذن <F>m′ = −1</F>.</> },
                        { id: 's3q3b', label: 'p', accept: ['3'], target: '3', marks: 2, answer: <><F>1 = −2 + p</F> إذن <F>p = 3</F>، والمعادلة <F>y = −x + 3</F>.</> },
                    ],
                },
            ],
        },
    ],
};

const fr: Exam = {
    title: 'Petit examen — Droites dans un repère',
    fact: 'Mathématiques · Unité 5 · Droites dans un repère',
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
                    prompt: <>Quel est le coefficient directeur de la droite d’équation <F>y = 3x − 5</F> ?</>,
                    fields: [{ id: 's1q1', label: 'Coefficient', accept: ['3'], target: '3', marks: 1.5, answer: <>Dans <F>y = mx + p</F>, le coefficient directeur est le nombre qui multiplie <F>x</F> : <F>m = 3</F>.</> }],
                },
                {
                    prompt: <>Quel est le coefficient directeur de la droite <F>(AB)</F> avec <F>A(1 ; 4)</F> et <F>B(3 ; 10)</F> ?</>,
                    fields: [{ id: 's1q2', label: 'Coefficient', accept: ['3'], target: '3', marks: 1.5, answer: <><F>m = (10 − 4)/(3 − 1) = 6/2 = 3</F>.</> }],
                },
                {
                    prompt: <>Les droites <F>y = 2x + 1</F> et <F>y = 2x − 7</F> sont-elles parallèles ?</>,
                    fields: [{ id: 's1q3', label: 'Réponse', accept: ['oui', 'yes', 'parallèles', 'paralleles'], marks: 1.5, answer: <>Les coefficients directeurs sont égaux, <F>2 = 2</F> : les droites sont parallèles et non confondues car <F>p</F> diffère.</> }],
                },
                {
                    prompt: <>Les droites <F>y = 3x + 2</F> et <F>y = −(1/3)x + 1</F> sont-elles perpendiculaires ?</>,
                    fields: [{ id: 's1q4', label: 'Réponse', accept: ['oui', 'yes', 'perpendiculaires'], marks: 1.5, answer: <><F>3 × (−1/3) = −1</F> : la condition est vérifiée, les droites sont perpendiculaires.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'Exercice 2',
            marks: 7,
            lead: 'Complétez le tableau (1 point par case), puis répondez à la question.',
            table: {
                head: ['Équation', 'Coefficient m', 'Ordonnée p'],
                rows: [
                    ['y = 2x + 3', { id: 's2r1m', label: 'm de y=2x+3', accept: ['2'], target: '2', marks: 1, answer: <>Le coefficient directeur <F>2</F>.</> }, { id: 's2r1p', label: 'p de y=2x+3', accept: ['3'], target: '3', marks: 1, answer: <>L’ordonnée à l’origine <F>3</F>.</> }],
                    ['y = −x + 5', { id: 's2r2m', label: 'm de y=−x+5', accept: ['-1', '−1'], target: '-1', marks: 1, answer: <>Le coefficient directeur <F ltr>−1</F>, car le coefficient de <F>x</F> est <F ltr>−1</F>.</> }, { id: 's2r2p', label: 'p de y=−x+5', accept: ['5'], target: '5', marks: 1, answer: <>L’ordonnée à l’origine <F>5</F>.</> }],
                    ['y = 4x', { id: 's2r3m', label: 'm de y=4x', accept: ['4'], target: '4', marks: 1, answer: <>Le coefficient directeur <F>4</F>.</> }, { id: 's2r3p', label: 'p de y=4x', accept: ['0', 'zéro'], target: '0', marks: 1, answer: <>L’ordonnée à l’origine <F>0</F> : la droite passe par l’origine.</> }],
                ],
            },
            questions: [
                {
                    prompt: <>Laquelle des trois droites passe par l’origine <F>O</F> du repère ?</>,
                    fields: [{ id: 's2q1', label: 'Réponse', accept: ['y=4x', '4x', 'y = 4x'], marks: 1, answer: <><F>y = 4x</F> seule, car <F>p = 0</F>.</> }],
                },
            ],
        },
        {
            n: 3,
            title: 'Exercice 3',
            marks: 7,
            lead: <>Dans un repère orthonormé, <F>A(2 ; 1)</F> et <F>B(6 ; 5)</F>.</>,
            questions: [
                {
                    prompt: <>L’équation de <F>(AB)</F> s’écrit <F>y = x + p</F>. Quelle est la valeur de <F>p</F> ?</>,
                    fields: [{ id: 's3q1', label: 'p', accept: ['-1', '−1'], target: '-1', marks: 2, answer: <><F>m = (5 − 1)/(6 − 2) = 1</F>, puis <F>1 = 2 + p</F> donc <F>p = −1</F>.</> }],
                },
                {
                    prompt: <>Le point <F>C(9 ; 8)</F> appartient-il à la droite <F>(AB)</F> ?</>,
                    fields: [{ id: 's3q2', label: 'Réponse', accept: ['oui', 'yes', 'appartient'], marks: 1, answer: <><F>9 − 1 = 8</F> : le point vérifie l’équation, il appartient à la droite.</> }],
                },
                {
                    prompt: <>Pour la droite passant par <F>A</F> et perpendiculaire à <F>(AB)</F> : quel est son coefficient directeur, et quelle est la valeur de <F>p</F> ?</>,
                    fields: [
                        { id: 's3q3a', label: 'Coefficient', accept: ['-1', '−1'], target: '-1', marks: 2, answer: <><F>1 × m′ = −1</F> donc <F>m′ = −1</F>.</> },
                        { id: 's3q3b', label: 'p', accept: ['3'], target: '3', marks: 2, answer: <><F>1 = −2 + p</F> donc <F>p = 3</F>, et l’équation est <F>y = −x + 3</F>.</> },
                    ],
                },
            ],
        },
    ],
};

const en: Exam = {
    title: 'Small exam — Lines in a coordinate system',
    fact: 'Mathematics · Unit 5 · Lines in a coordinate system',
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
                    prompt: <>What is the gradient of the line <F>y = 3x − 5</F>?</>,
                    fields: [{ id: 's1q1', label: 'Gradient', accept: ['3'], target: '3', marks: 1.5, answer: <>In <F>y = mx + p</F>, the gradient is the number multiplying <F>x</F>: <F>m = 3</F>.</> }],
                },
                {
                    prompt: <>What is the gradient of the line <F>(AB)</F> with <F>A(1 ; 4)</F> and <F>B(3 ; 10)</F>?</>,
                    fields: [{ id: 's1q2', label: 'Gradient', accept: ['3'], target: '3', marks: 1.5, answer: <><F>m = (10 − 4)/(3 − 1) = 6/2 = 3</F>.</> }],
                },
                {
                    prompt: <>Are the lines <F>y = 2x + 1</F> and <F>y = 2x − 7</F> parallel?</>,
                    fields: [{ id: 's1q3', label: 'Answer', accept: ['yes', 'oui', 'parallel'], marks: 1.5, answer: <>The gradients are equal, <F>2 = 2</F>: the lines are parallel and not the same line, because <F>p</F> differs.</> }],
                },
                {
                    prompt: <>Are the lines <F>y = 3x + 2</F> and <F>y = −(1/3)x + 1</F> perpendicular?</>,
                    fields: [{ id: 's1q4', label: 'Answer', accept: ['yes', 'oui', 'perpendicular'], marks: 1.5, answer: <><F>3 × (−1/3) = −1</F>: the condition holds, so the lines are perpendicular.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'Exercise 2',
            marks: 7,
            lead: 'Complete the table (1 mark per cell), then answer the question.',
            table: {
                head: ['Equation', 'Gradient m', 'Intercept p'],
                rows: [
                    ['y = 2x + 3', { id: 's2r1m', label: 'm of y=2x+3', accept: ['2'], target: '2', marks: 1, answer: <>The gradient is <F>2</F>.</> }, { id: 's2r1p', label: 'p of y=2x+3', accept: ['3'], target: '3', marks: 1, answer: <>The intercept is <F>3</F>.</> }],
                    ['y = −x + 5', { id: 's2r2m', label: 'm of y=−x+5', accept: ['-1', '−1'], target: '-1', marks: 1, answer: <>The gradient is <F ltr>−1</F>, because the coefficient of <F>x</F> is <F ltr>−1</F>.</> }, { id: 's2r2p', label: 'p of y=−x+5', accept: ['5'], target: '5', marks: 1, answer: <>The intercept is <F>5</F>.</> }],
                    ['y = 4x', { id: 's2r3m', label: 'm of y=4x', accept: ['4'], target: '4', marks: 1, answer: <>The gradient is <F>4</F>.</> }, { id: 's2r3p', label: 'p of y=4x', accept: ['0', 'zero'], target: '0', marks: 1, answer: <>The intercept is <F>0</F>, so the line passes through the origin.</> }],
                ],
            },
            questions: [
                {
                    prompt: <>Which of the three lines passes through the origin <F>O</F>?</>,
                    fields: [{ id: 's2q1', label: 'Answer', accept: ['y=4x', '4x', 'y = 4x'], marks: 1, answer: <><F>y = 4x</F> only, because <F>p = 0</F>.</> }],
                },
            ],
        },
        {
            n: 3,
            title: 'Exercise 3',
            marks: 7,
            lead: <>In an orthonormal coordinate system, <F>A(2 ; 1)</F> and <F>B(6 ; 5)</F>.</>,
            questions: [
                {
                    prompt: <>The equation of <F>(AB)</F> is <F>y = x + p</F>. What is <F>p</F>?</>,
                    fields: [{ id: 's3q1', label: 'p', accept: ['-1', '−1'], target: '-1', marks: 2, answer: <><F>m = (5 − 1)/(6 − 2) = 1</F>, then <F>1 = 2 + p</F>, so <F>p = −1</F>.</> }],
                },
                {
                    prompt: <>Does the point <F>C(9 ; 8)</F> lie on the line <F>(AB)</F>?</>,
                    fields: [{ id: 's3q2', label: 'Answer', accept: ['yes', 'oui', 'it does'], marks: 1, answer: <><F>9 − 1 = 8</F>: the point satisfies the equation, so it lies on the line.</> }],
                },
                {
                    prompt: <>For the line through <F>A</F> perpendicular to <F>(AB)</F>: what is its gradient, and what is <F>p</F>?</>,
                    fields: [
                        { id: 's3q3a', label: 'Gradient', accept: ['-1', '−1'], target: '-1', marks: 2, answer: <><F>1 × m′ = −1</F>, so <F>m′ = −1</F>.</> },
                        { id: 's3q3b', label: 'p', accept: ['3'], target: '3', marks: 2, answer: <><F>1 = −2 + p</F>, so <F>p = 3</F> and the equation is <F>y = −x + 3</F>.</> },
                    ],
                },
            ],
        },
    ],
};

export const m5Exam = { ar, fr, en };
