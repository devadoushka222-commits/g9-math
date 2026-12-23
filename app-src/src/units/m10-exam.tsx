import React from 'react';
import { F } from '../lesson';
import { Exam } from '../exam';

/* Mathematics unit 10, a school-style mini exam: three exercises, 20 marks, 30 minutes. */

const ar: Exam = {
    title: 'امتحان صغير — الانسحاب والأشعة',
    fact: 'رياضيات · الوحدة 10 · الانسحاب والأشعة',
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
                    prompt: <>إذا كان <F>A(2 ; 1)</F> و <F>B(5 ; 5)</F>، فما فاصلة الشعاع <F>AB</F>؟</>,
                    fields: [{ id: 's1q1', label: 'الفاصلة', accept: ['3', 'ثلاثة'], target: '3', marks: 1.5, answer: <><F>AB(5 − 2 ; 5 − 1) = AB(3 ; 4)</F>، فالفاصلة <F>3</F>.</> }],
                },
                {
                    prompt: <>النقطة <F>M(1 ; 2)</F> والانسحاب الذي شعاعه <F>u(2 ; 3)</F>. ما ترتيبة صورة <F>M</F>؟</>,
                    fields: [{ id: 's1q2', label: 'الترتيبة', accept: ['5', 'خمسة'], target: '5', marks: 1.5, answer: <><F>M′(1 + 2 ; 2 + 3) = M′(3 ; 5)</F>، فالترتيبة <F>5</F>.</> }],
                },
                {
                    prompt: <>بحسب علاقة شال، ما الشعاع الذي يساوي <F>AB + BC</F>؟</>,
                    fields: [{ id: 's1q3', label: 'الشعاع', accept: ['ac'], marks: 1.5, answer: <><F>AB + BC = AC</F>، فالنقطتان المتوسطتان تُحذفان.</> }],
                },
                {
                    prompt: <>إذا كان <F>AB = CD</F>، فما نوع الرباعي <F>ABDC</F>؟</>,
                    fields: [{ id: 's1q4', label: 'النوع', accept: ['متوازي أضلاع', 'متوازي اضلاع', 'parallelogram'], marks: 1.5, answer: <>متوازي أضلاع، لأن <F>[AB]</F> و <F>[CD]</F> متوازيان ومتساويان في الطول.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'التمرين الثاني',
            marks: 7,
            lead: 'أكمل إحداثيي الصورة في كل صف (علامة لكل خانة)، ثم أجب عن السؤال بعده.',
            table: {
                head: ['M', 'u', 'الصورة'],
                rows: [
                    ['(1 ; 2)', '(2 ; 3)', { id: 's2r1x', label: 'x صف 1', accept: ['3'], target: '3', marks: 1, answer: <><F>x′ = 1 + 2 = 3</F>.</> }],
                    ['(0 ; 0)', '(4 ; −1)', { id: 's2r2x', label: 'x صف 2', accept: ['4'], target: '4', marks: 1, answer: <><F>x′ = 0 + 4 = 4</F>.</> }],
                    ['(2 ; 5)', '(−3 ; 2)', { id: 's2r3x', label: 'x صف 3', accept: ['-1', '−1'], target: '-1', marks: 1, answer: <><F>x′ = 2 − 3 = −1</F>.</> }],
                ],
            },
            questions: [
                {
                    prompt: <>ما مجموع إحداثيي صورة <F>(2 ; 5)</F> بالانسحاب <F>u(−3 ; 2)</F>؟</>,
                    fields: [{ id: 's2q1', label: 'المجموع', accept: ['6'], target: '6', marks: 4, answer: <>الصورة <F>(2 − 3 ; 5 + 2) = (−1 ; 7)</F>، ومجموع إحداثييها <F ltr>−1 + 7 = 6</F>.</> }],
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
                    prompt: <>إذا كان <F>A(2 ; 1)</F> و <F>B(5 ; 5)</F>، فما طول الشعاع <F>AB</F>؟</>,
                    fields: [{ id: 's3q1', label: 'الطول', accept: ['5'], target: '5', marks: 2, answer: <><F>AB(3 ; 4)</F> وطوله <F>√(9 + 16) = 5</F>.</> }],
                },
                {
                    prompt: <>صورة <F>C(1 ; 5)</F> بالانسحاب الذي شعاعه <F>u(3 ; 1)</F>: ما فاصلتها؟</>,
                    fields: [{ id: 's3q2', label: 'الفاصلة', accept: ['4'], target: '4', marks: 2, answer: <><F>C′(1 + 3 ; 5 + 1) = C′(4 ; 6)</F>، فالفاصلة <F>4</F>.</> }],
                },
                {
                    prompt: <>في السؤال نفسه، ما ترتيبة صورة <F>C</F>؟</>,
                    fields: [{ id: 's3q3', label: 'الترتيبة', accept: ['6'], target: '6', marks: 3, answer: <>الترتيبة <F>5 + 1 = 6</F>.</> }],
                },
            ],
        },
    ],
};

const fr: Exam = {
    title: 'Petit examen — Translations et vecteurs',
    fact: 'Mathématiques · Unité 10 · Translations et vecteurs',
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
                    prompt: <>Si <F>A(2 ; 1)</F> et <F>B(5 ; 5)</F>, quelle est l’abscisse du vecteur <F>AB</F> ?</>,
                    fields: [{ id: 's1q1', label: 'Abscisse', accept: ['3', 'trois'], target: '3', marks: 1.5, answer: <><F>AB(5 − 2 ; 5 − 1) = AB(3 ; 4)</F> : l’abscisse est <F>3</F>.</> }],
                },
                {
                    prompt: <>Le point <F>M(1 ; 2)</F> et la translation de vecteur <F>u(2 ; 3)</F>. Quelle est l’ordonnée de l’image de <F>M</F> ?</>,
                    fields: [{ id: 's1q2', label: 'Ordonnée', accept: ['5', 'cinq'], target: '5', marks: 1.5, answer: <><F>M′(1 + 2 ; 2 + 3) = M′(3 ; 5)</F> : l’ordonnée est <F>5</F>.</> }],
                },
                {
                    prompt: <>D’après la relation de Chasles, quel vecteur est égal à <F>AB + BC</F> ?</>,
                    fields: [{ id: 's1q3', label: 'Vecteur', accept: ['ac'], marks: 1.5, answer: <><F>AB + BC = AC</F> : les points intermédiaires s’annulent.</> }],
                },
                {
                    prompt: <>Si <F>AB = CD</F>, quelle est la nature du quadrilatère <F>ABDC</F> ?</>,
                    fields: [{ id: 's1q4', label: 'Nature', accept: ['parallélogramme', 'parallelogramme', 'parallelogram'], marks: 1.5, answer: <>Un parallélogramme, car <F>[AB]</F> et <F>[CD]</F> sont parallèles et de même longueur.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'Exercice 2',
            marks: 7,
            lead: 'Complétez l’abscisse de l’image dans chaque ligne (1 point par case), puis répondez à la question.',
            table: {
                head: ['M', 'u', 'Image'],
                rows: [
                    ['(1 ; 2)', '(2 ; 3)', { id: 's2r1x', label: 'x ligne 1', accept: ['3'], target: '3', marks: 1, answer: <><F>x′ = 1 + 2 = 3</F>.</> }],
                    ['(0 ; 0)', '(4 ; −1)', { id: 's2r2x', label: 'x ligne 2', accept: ['4'], target: '4', marks: 1, answer: <><F>x′ = 0 + 4 = 4</F>.</> }],
                    ['(2 ; 5)', '(−3 ; 2)', { id: 's2r3x', label: 'x ligne 3', accept: ['-1', '−1'], target: '-1', marks: 1, answer: <><F>x′ = 2 − 3 = −1</F>.</> }],
                ],
            },
            questions: [
                {
                    prompt: <>Quelle est la somme des coordonnées de l’image de <F>(2 ; 5)</F> par la translation de vecteur <F>u(−3 ; 2)</F> ?</>,
                    fields: [{ id: 's2q1', label: 'Somme', accept: ['6'], target: '6', marks: 4, answer: <>L’image est <F>(2 − 3 ; 5 + 2) = (−1 ; 7)</F>, et la somme de ses coordonnées vaut <F ltr>−1 + 7 = 6</F>.</> }],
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
                    prompt: <>Si <F>A(2 ; 1)</F> et <F>B(5 ; 5)</F>, quelle est la longueur du vecteur <F>AB</F> ?</>,
                    fields: [{ id: 's3q1', label: 'Longueur', accept: ['5'], target: '5', marks: 2, answer: <><F>AB(3 ; 4)</F> et sa longueur est <F>√(9 + 16) = 5</F>.</> }],
                },
                {
                    prompt: <>L’image de <F>C(1 ; 5)</F> par la translation de vecteur <F>u(3 ; 1)</F> : quelle est son abscisse ?</>,
                    fields: [{ id: 's3q2', label: 'Abscisse', accept: ['4'], target: '4', marks: 2, answer: <><F>C′(1 + 3 ; 5 + 1) = C′(4 ; 6)</F> : l’abscisse est <F>4</F>.</> }],
                },
                {
                    prompt: <>Dans la même question, quelle est l’ordonnée de l’image de <F>C</F> ?</>,
                    fields: [{ id: 's3q3', label: 'Ordonnée', accept: ['6'], target: '6', marks: 3, answer: <>L’ordonnée est <F>5 + 1 = 6</F>.</> }],
                },
            ],
        },
    ],
};

const en: Exam = {
    title: 'Small exam — Translations and vectors',
    fact: 'Mathematics · Unit 10 · Translations and vectors',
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
                    prompt: <>If <F>A(2 ; 1)</F> and <F>B(5 ; 5)</F>, what is the x-component of vector <F>AB</F>?</>,
                    fields: [{ id: 's1q1', label: 'x', accept: ['3', 'three'], target: '3', marks: 1.5, answer: <><F>AB(5 − 2 ; 5 − 1) = AB(3 ; 4)</F>: the x-component is <F>3</F>.</> }],
                },
                {
                    prompt: <>Point <F>M(1 ; 2)</F> and the translation of vector <F>u(2 ; 3)</F>. What is the y-coordinate of the image of <F>M</F>?</>,
                    fields: [{ id: 's1q2', label: 'y', accept: ['5', 'five'], target: '5', marks: 1.5, answer: <><F>M′(1 + 2 ; 2 + 3) = M′(3 ; 5)</F>: the y-coordinate is <F>5</F>.</> }],
                },
                {
                    prompt: <>By Chasles’ relation, which vector equals <F>AB + BC</F>?</>,
                    fields: [{ id: 's1q3', label: 'Vector', accept: ['ac'], marks: 1.5, answer: <><F>AB + BC = AC</F>: the middle points cancel.</> }],
                },
                {
                    prompt: <>If <F>AB = CD</F>, what kind of quadrilateral is <F>ABDC</F>?</>,
                    fields: [{ id: 's1q4', label: 'Kind', accept: ['parallelogram'], marks: 1.5, answer: <>A parallelogram, because <F>[AB]</F> and <F>[CD]</F> are parallel and equal in length.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'Exercise 2',
            marks: 7,
            lead: 'Fill in the x-coordinate of the image in each row (1 mark each), then answer the question.',
            table: {
                head: ['M', 'u', 'Image'],
                rows: [
                    ['(1 ; 2)', '(2 ; 3)', { id: 's2r1x', label: 'x row 1', accept: ['3'], target: '3', marks: 1, answer: <><F>x′ = 1 + 2 = 3</F>.</> }],
                    ['(0 ; 0)', '(4 ; −1)', { id: 's2r2x', label: 'x row 2', accept: ['4'], target: '4', marks: 1, answer: <><F>x′ = 0 + 4 = 4</F>.</> }],
                    ['(2 ; 5)', '(−3 ; 2)', { id: 's2r3x', label: 'x row 3', accept: ['-1', '−1'], target: '-1', marks: 1, answer: <><F>x′ = 2 − 3 = −1</F>.</> }],
                ],
            },
            questions: [
                {
                    prompt: <>What is the sum of the coordinates of the image of <F>(2 ; 5)</F> under the translation of vector <F>u(−3 ; 2)</F>?</>,
                    fields: [{ id: 's2q1', label: 'Sum', accept: ['6'], target: '6', marks: 4, answer: <>The image is <F>(2 − 3 ; 5 + 2) = (−1 ; 7)</F>, and its coordinates add up to <F ltr>−1 + 7 = 6</F>.</> }],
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
                    prompt: <>If <F>A(2 ; 1)</F> and <F>B(5 ; 5)</F>, what is the length of vector <F>AB</F>?</>,
                    fields: [{ id: 's3q1', label: 'Length', accept: ['5'], target: '5', marks: 2, answer: <><F>AB(3 ; 4)</F> and its length is <F>√(9 + 16) = 5</F>.</> }],
                },
                {
                    prompt: <>The image of <F>C(1 ; 5)</F> under the translation of vector <F>u(3 ; 1)</F>: what is its x-coordinate?</>,
                    fields: [{ id: 's3q2', label: 'x', accept: ['4'], target: '4', marks: 2, answer: <><F>C′(1 + 3 ; 5 + 1) = C′(4 ; 6)</F>: the x-coordinate is <F>4</F>.</> }],
                },
                {
                    prompt: <>In the same question, what is the y-coordinate of the image of <F>C</F>?</>,
                    fields: [{ id: 's3q3', label: 'y', accept: ['6'], target: '6', marks: 3, answer: <>The y-coordinate is <F>5 + 1 = 6</F>.</> }],
                },
            ],
        },
    ],
};

export const m10Exam = { ar, fr, en };
