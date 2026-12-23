import React from 'react';
import { F } from '../lesson';
import { Exam } from '../exam';

/* Mathematics unit 8 (acute angles only), a school-style mini exam: three exercises, 20 marks, 30 minutes. */

const ar: Exam = {
    title: 'امتحان صغير — النسب المثلثية',
    fact: 'رياضيات · الوحدة 8 · النسب المثلثية',
    duration: '30 دقيقة',
    total: 20,
    intro: 'ثلاثة تمارين كما في ورقة المدرسة، ولكل سؤال علامة. أجب عن كل الأسئلة ثم اضغط «صحّح الامتحان» لترى علامتك والإجابات النموذجية. لا توجد مساعدة ولا تصحيح فوري هنا.',
    sections: [
        {
            n: 1,
            title: 'التمرين الأول',
            marks: 6,
            lead: <>المثلث <F>ABC</F> قائم في <F>B</F>، حيث <F>AB = 3</F> و <F>BC = 4</F> و <F>AC = 5</F>. أجب عن الأسئلة الأربعة (1.5 علامة لكل سؤال).</>,
            questions: [
                {
                    prompt: <>ما <F>sin A</F>؟</>,
                    fields: [{ id: 's1q1', label: 'sin A', accept: ['0.8', '0,8', '4/5'], target: '0.8', marks: 1.5, answer: <><F>sin A = BC/AC = 4/5 = 0,8</F>.</> }],
                },
                {
                    prompt: <>ما <F>cos A</F>؟</>,
                    fields: [{ id: 's1q2', label: 'cos A', accept: ['0.6', '0,6', '3/5'], target: '0.6', marks: 1.5, answer: <><F>cos A = AB/AC = 3/5 = 0,6</F>.</> }],
                },
                {
                    prompt: <>ما <F>tan C</F>؟</>,
                    fields: [{ id: 's1q3', label: 'tan C', accept: ['0.75', '0,75', '3/4'], target: '0.75', marks: 1.5, answer: <>بالنسبة إلى <F>C</F>: المقابل <F>[AB]</F> والمجاور <F>[BC]</F>، إذن <F>tan C = 3/4 = 0,75</F>.</> }],
                },
                {
                    prompt: <>إذا كان <F>sin α = 0,6</F> و <F>α</F> زاوية حادة، فما <F>cos α</F>؟</>,
                    fields: [{ id: 's1q4', label: 'cos α', accept: ['0.8', '0,8', '4/5'], target: '0.8', marks: 1.5, answer: <><F>cos²α = 1 − 0,36 = 0,64</F>، و <F>α</F> حادة فجيب تمامها موجب: <F>cos α = 0,8</F>.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'التمرين الثاني',
            marks: 7,
            lead: <>للزاوية الحادة <F>α</F>، أكمل الخانات الفارغة (1.5 علامة لكل خانة)، ثم أجب عن السؤال بعده.</>,
            table: {
                head: ['sin α', 'cos α', 'tan α'],
                rows: [
                    ['0,6', { id: 's2r1c', label: 'cos صف 1', accept: ['0.8', '0,8', '4/5'], target: '0.8', marks: 1.5, answer: <><F>cos²α = 1 − 0,36 = 0,64</F> إذن <F>cos α = 0,8</F>.</> }, { id: 's2r1t', label: 'tan صف 1', accept: ['0.75', '0,75', '3/4'], target: '0.75', marks: 1.5, answer: <><F>tan α = 0,6/0,8 = 0,75</F>.</> }],
                    ['0,8', { id: 's2r2c', label: 'cos صف 2', accept: ['0.6', '0,6', '3/5'], target: '0.6', marks: 1.5, answer: <><F>cos²α = 1 − 0,64 = 0,36</F> إذن <F>cos α = 0,6</F>.</> }, { id: 's2r2t', label: 'tan صف 2', accept: ['1.33', '1,33', '4/3'], target: '1.33', marks: 1.5, answer: <><F>tan α = 0,8/0,6 = 4/3 ≈ 1,33</F>.</> }],
                ],
            },
            questions: [
                {
                    prompt: <>إذا كان <F>sin α = 0,6</F>، فما قيمة <F>sin²α + cos²α</F>؟</>,
                    fields: [{ id: 's2q1', label: 'القيمة', accept: ['1'], target: '1', marks: 1, answer: <><F>0,36 + 0,64 = 1</F>، وهي علاقة تتحقق لكل زاوية حادة.</> }],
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
                    prompt: <>المثلث <F>ABC</F> قائم في <F>B</F>، <F>AB = 6</F> و <F>AC = 10</F>. ما <F>BC</F>؟</>,
                    fields: [{ id: 's3q1', label: 'BC', accept: ['8'], target: '8', marks: 2, answer: <><F>BC² = 100 − 36 = 64</F> إذن <F>BC = 8</F>.</> }],
                },
                {
                    prompt: <>في المثلث نفسه، ما <F>sin A</F>؟</>,
                    fields: [{ id: 's3q2', label: 'sin A', accept: ['0.8', '0,8', '8/10', '4/5'], target: '0.8', marks: 2, answer: <><F>sin A = BC/AC = 8/10 = 0,8</F>.</> }],
                },
                {
                    prompt: <>في معلم، المستقيم <F>(OA)</F> يمر بـ <F>O</F> و <F>A(3 ; 6)</F>. ما ظل الزاوية التي يصنعها مع محور الفواصل؟</>,
                    fields: [{ id: 's3q3', label: 'tan', accept: ['2'], target: '2', marks: 3, answer: <><F>tan α = 6/3 = 2</F>، وهو ميل المستقيم.</> }],
                },
            ],
        },
    ],
};

const fr: Exam = {
    title: 'Petit examen — Relations trigonométriques',
    fact: 'Mathématiques · Unité 8 · Relations trigonométriques',
    duration: '30 minutes',
    total: 20,
    intro: 'Trois exercices comme sur une copie de classe, avec des points par question. Répondez à tout, puis appuyez sur « Corriger l’examen » pour voir votre note et le corrigé. Ici, pas d’indice et pas de correction au fur et à mesure.',
    sections: [
        {
            n: 1,
            title: 'Exercice 1',
            marks: 6,
            lead: <>Le triangle <F>ABC</F> est rectangle en <F>B</F>, avec <F>AB = 3</F>, <F>BC = 4</F> et <F>AC = 5</F>. Répondez aux quatre questions (1,5 point par question).</>,
            questions: [
                {
                    prompt: <>Combien vaut <F>sin A</F> ?</>,
                    fields: [{ id: 's1q1', label: 'sin A', accept: ['0.8', '0,8', '4/5'], target: '0.8', marks: 1.5, answer: <><F>sin A = BC/AC = 4/5 = 0,8</F>.</> }],
                },
                {
                    prompt: <>Combien vaut <F>cos A</F> ?</>,
                    fields: [{ id: 's1q2', label: 'cos A', accept: ['0.6', '0,6', '3/5'], target: '0.6', marks: 1.5, answer: <><F>cos A = AB/AC = 3/5 = 0,6</F>.</> }],
                },
                {
                    prompt: <>Combien vaut <F>tan C</F> ?</>,
                    fields: [{ id: 's1q3', label: 'tan C', accept: ['0.75', '0,75', '3/4'], target: '0.75', marks: 1.5, answer: <>Pour l’angle <F>C</F> : côté opposé <F>[AB]</F>, côté adjacent <F>[BC]</F>, donc <F>tan C = 3/4 = 0,75</F>.</> }],
                },
                {
                    prompt: <>Si <F>sin α = 0,6</F> et <F>α</F> est un angle aigu, combien vaut <F>cos α</F> ?</>,
                    fields: [{ id: 's1q4', label: 'cos α', accept: ['0.8', '0,8', '4/5'], target: '0.8', marks: 1.5, answer: <><F>cos²α = 1 − 0,36 = 0,64</F>, et <F>α</F> est aigu donc son cosinus est positif : <F>cos α = 0,8</F>.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'Exercice 2',
            marks: 7,
            lead: <>Pour l’angle aigu <F>α</F>, complétez les cases vides (1,5 point par case), puis répondez à la question.</>,
            table: {
                head: ['sin α', 'cos α', 'tan α'],
                rows: [
                    ['0,6', { id: 's2r1c', label: 'cos ligne 1', accept: ['0.8', '0,8', '4/5'], target: '0.8', marks: 1.5, answer: <><F>cos²α = 1 − 0,36 = 0,64</F>, donc <F>cos α = 0,8</F>.</> }, { id: 's2r1t', label: 'tan ligne 1', accept: ['0.75', '0,75', '3/4'], target: '0.75', marks: 1.5, answer: <><F>tan α = 0,6/0,8 = 0,75</F>.</> }],
                    ['0,8', { id: 's2r2c', label: 'cos ligne 2', accept: ['0.6', '0,6', '3/5'], target: '0.6', marks: 1.5, answer: <><F>cos²α = 1 − 0,64 = 0,36</F>, donc <F>cos α = 0,6</F>.</> }, { id: 's2r2t', label: 'tan ligne 2', accept: ['1.33', '1,33', '4/3'], target: '1.33', marks: 1.5, answer: <><F>tan α = 0,8/0,6 = 4/3 ≈ 1,33</F>.</> }],
                ],
            },
            questions: [
                {
                    prompt: <>Si <F>sin α = 0,6</F>, combien vaut <F>sin²α + cos²α</F> ?</>,
                    fields: [{ id: 's2q1', label: 'Valeur', accept: ['1'], target: '1', marks: 1, answer: <><F>0,36 + 0,64 = 1</F> : cette relation est vraie pour tout angle aigu.</> }],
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
                    prompt: <>Le triangle <F>ABC</F> est rectangle en <F>B</F>, <F>AB = 6</F> et <F>AC = 10</F>. Combien vaut <F>BC</F> ?</>,
                    fields: [{ id: 's3q1', label: 'BC', accept: ['8'], target: '8', marks: 2, answer: <><F>BC² = 100 − 36 = 64</F>, donc <F>BC = 8</F>.</> }],
                },
                {
                    prompt: <>Dans ce même triangle, combien vaut <F>sin A</F> ?</>,
                    fields: [{ id: 's3q2', label: 'sin A', accept: ['0.8', '0,8', '8/10', '4/5'], target: '0.8', marks: 2, answer: <><F>sin A = BC/AC = 8/10 = 0,8</F>.</> }],
                },
                {
                    prompt: <>Dans un repère, la droite <F>(OA)</F> passe par <F>O</F> et <F>A(3 ; 6)</F>. Quelle est la tangente de l’angle qu’elle fait avec l’axe des abscisses ?</>,
                    fields: [{ id: 's3q3', label: 'tan', accept: ['2'], target: '2', marks: 3, answer: <><F>tan α = 6/3 = 2</F>, c’est aussi le coefficient directeur de la droite.</> }],
                },
            ],
        },
    ],
};

const en: Exam = {
    title: 'Small exam — Trigonometric ratios',
    fact: 'Mathematics · Unit 8 · Trigonometric ratios',
    duration: '30 minutes',
    total: 20,
    intro: 'Three exercises the way a school paper sets them, with marks on every question. Answer everything, then press “Mark the exam” to see your score and the model answers. There are no hints and no checking as you go here.',
    sections: [
        {
            n: 1,
            title: 'Exercise 1',
            marks: 6,
            lead: <>Triangle <F>ABC</F> is right-angled at <F>B</F>, with <F>AB = 3</F>, <F>BC = 4</F> and <F>AC = 5</F>. Answer the four questions (1.5 marks each).</>,
            questions: [
                {
                    prompt: <>What is <F>sin A</F>?</>,
                    fields: [{ id: 's1q1', label: 'sin A', accept: ['0.8', '0,8', '4/5'], target: '0.8', marks: 1.5, answer: <><F>sin A = BC/AC = 4/5 = 0.8</F>.</> }],
                },
                {
                    prompt: <>What is <F>cos A</F>?</>,
                    fields: [{ id: 's1q2', label: 'cos A', accept: ['0.6', '0,6', '3/5'], target: '0.6', marks: 1.5, answer: <><F>cos A = AB/AC = 3/5 = 0.6</F>.</> }],
                },
                {
                    prompt: <>What is <F>tan C</F>?</>,
                    fields: [{ id: 's1q3', label: 'tan C', accept: ['0.75', '0,75', '3/4'], target: '0.75', marks: 1.5, answer: <>For angle <F>C</F>: opposite side <F>[AB]</F>, adjacent side <F>[BC]</F>, so <F>tan C = 3/4 = 0.75</F>.</> }],
                },
                {
                    prompt: <>If <F>sin α = 0.6</F> and <F>α</F> is acute, what is <F>cos α</F>?</>,
                    fields: [{ id: 's1q4', label: 'cos α', accept: ['0.8', '0,8', '4/5'], target: '0.8', marks: 1.5, answer: <><F>cos²α = 1 − 0.36 = 0.64</F>, and <F>α</F> is acute so its cosine is positive: <F>cos α = 0.8</F>.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'Exercise 2',
            marks: 7,
            lead: <>For the acute angle <F>α</F>, fill in the empty cells (1.5 marks each), then answer the question.</>,
            table: {
                head: ['sin α', 'cos α', 'tan α'],
                rows: [
                    ['0.6', { id: 's2r1c', label: 'cos row 1', accept: ['0.8', '0,8', '4/5'], target: '0.8', marks: 1.5, answer: <><F>cos²α = 1 − 0.36 = 0.64</F>, so <F>cos α = 0.8</F>.</> }, { id: 's2r1t', label: 'tan row 1', accept: ['0.75', '0,75', '3/4'], target: '0.75', marks: 1.5, answer: <><F>tan α = 0.6/0.8 = 0.75</F>.</> }],
                    ['0.8', { id: 's2r2c', label: 'cos row 2', accept: ['0.6', '0,6', '3/5'], target: '0.6', marks: 1.5, answer: <><F>cos²α = 1 − 0.64 = 0.36</F>, so <F>cos α = 0.6</F>.</> }, { id: 's2r2t', label: 'tan row 2', accept: ['1.33', '1,33', '4/3'], target: '1.33', marks: 1.5, answer: <><F>tan α = 0.8/0.6 = 4/3 ≈ 1.33</F>.</> }],
                ],
            },
            questions: [
                {
                    prompt: <>If <F>sin α = 0.6</F>, what is <F>sin²α + cos²α</F>?</>,
                    fields: [{ id: 's2q1', label: 'Value', accept: ['1'], target: '1', marks: 1, answer: <><F>0.36 + 0.64 = 1</F>: the relation holds for every acute angle.</> }],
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
                    prompt: <>Triangle <F>ABC</F> is right-angled at <F>B</F>, <F>AB = 6</F> and <F>AC = 10</F>. What is <F>BC</F>?</>,
                    fields: [{ id: 's3q1', label: 'BC', accept: ['8'], target: '8', marks: 2, answer: <><F>BC² = 100 − 36 = 64</F>, so <F>BC = 8</F>.</> }],
                },
                {
                    prompt: <>In the same triangle, what is <F>sin A</F>?</>,
                    fields: [{ id: 's3q2', label: 'sin A', accept: ['0.8', '0,8', '8/10', '4/5'], target: '0.8', marks: 2, answer: <><F>sin A = BC/AC = 8/10 = 0.8</F>.</> }],
                },
                {
                    prompt: <>In a coordinate system, the line <F>(OA)</F> passes through <F>O</F> and <F>A(3 ; 6)</F>. What is the tangent of the angle it makes with the x-axis?</>,
                    fields: [{ id: 's3q3', label: 'tan', accept: ['2'], target: '2', marks: 3, answer: <><F>tan α = 6/3 = 2</F>, which is also the gradient of the line.</> }],
                },
            ],
        },
    ],
};

export const m8Exam = { ar, fr, en };
