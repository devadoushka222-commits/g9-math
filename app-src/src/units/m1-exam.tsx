import React from 'react';
import { F } from '../lesson';
import { Exam } from '../exam';

/* Mathematics unit 1, a school-style mini exam: three exercises, 20 marks, 30 minutes.
   Numbers are identical in the three languages; only the wording changes. */

const ar: Exam = {
    title: 'امتحان صغير — الأعداد الحقيقية',
    fact: 'رياضيات · الوحدة 1 · الأعداد الحقيقية',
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
                    prompt: <>العدد <F ltr>−7</F> عدد صحيح سالب. ما أصغر مجموعة من المجموعات الأربع ينتمي إليها؟ اكتب: طبيعي، أو صحيح، أو ناطق، أو حقيقي.</>,
                    fields: [{ id: 's1q1', label: 'المجموعة', accept: ['صحيح', 'عدد صحيح', 'صحيحة', 'z', 'ℤ'], marks: 1.5, answer: <>الأعداد الصحيحة: <F ltr>−7</F> صحيح وليس طبيعياً لأنه سالب.</> }],
                },
                {
                    prompt: <>العدد <F ltr>0,454545…</F> توسيعه العشري دوري. اكتبه على شكل كسر في أبسط صورة.</>,
                    fields: [{ id: 's1q2', label: 'الكسر', accept: ['5/11'], marks: 1.5, answer: <><F>100x = 45,454545…</F> و <F>x = 0,454545…</F>، إذن <F>99x = 45</F> و <span className="app-end"><F>x = 45/99 = 5/11</F>.</span></> }],
                },
                {
                    prompt: <>أي العددين أكبر: <F>√50</F> أم <F>7</F>؟ اكتب العدد الأكبر.</>,
                    fields: [{ id: 's1q3', label: 'الأكبر', accept: ['√50', 'جذر50', 'جذر 50', 'sqrt50', '√٥٠'], marks: 1.5, answer: <><F>√50</F> أكبر، لأن <F>50 &gt; 49</F> ومنه <span className="app-end"><F>√50 &gt; √49 = 7</F>.</span></> }],
                },
                {
                    prompt: <>احسب <span className="app-end"><F>|2 − 9|</F>.</span></>,
                    fields: [{ id: 's1q4', label: 'الناتج', accept: ['7'], target: '7', marks: 1.5, answer: <><F>2 − 9 = −7</F> و <F>|−7| = 7</F>، لأن القيمة المطلقة بُعد عن الصفر.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'التمرين الثاني',
            marks: 7,
            lead: 'أكمل الخانات الفارغة في الجدول (علامة لكل خانة)، ثم أجب عن السؤال بعده.',
            table: {
                head: ['العدد', 'ناطق أم غير ناطق؟', 'المجموعة الأصغر'],
                rows: [
                    ['√5', { id: 's2r1a', label: 'طبيعة √5', accept: ['غير ناطق', 'غيرناطق', 'لا', 'irrationnel', 'irrational'], marks: 1, answer: <>غير ناطق: توسيعه العشري غير منتهٍ وغير دوري.</> }, { id: 's2r1b', label: 'مجموعة √5', accept: ['حقيقي', 'حقيقية', 'r', 'ℝ'], marks: 1, answer: <>حقيقي، لأن كل عدد غير ناطق هو عدد حقيقي.</> }],
                    ['−3', { id: 's2r2a', label: 'طبيعة −3', accept: ['ناطق', 'ناطقة', 'q', 'ℚ'], marks: 1, answer: <>ناطق: <F ltr>−3 = −3/1</F> كسر بسطه ومقامه صحيحان.</> }, { id: 's2r2b', label: 'مجموعة −3', accept: ['صحيح', 'عدد صحيح', 'z', 'ℤ'], marks: 1, answer: <>صحيح، وهو أصغر مجموعة ينتمي إليها.</> }],
                    ['√9', { id: 's2r3a', label: 'طبيعة √9', accept: ['ناطق', 'ناطقة', 'q', 'ℚ'], marks: 1, answer: <><F>√9 = 3</F>، فهو ناطق.</> }, { id: 's2r3b', label: 'مجموعة √9', accept: ['طبيعي', 'عدد طبيعي', 'n', 'ℕ'], marks: 1, answer: <><F>√9 = 3</F>، وهو عدد طبيعي.</> }],
                ],
            },
            questions: [
                {
                    prompt: <>أي الأعداد الثلاثة عدد طبيعي؟</>,
                    fields: [{ id: 's2q1', label: 'الجواب', accept: ['√9', 'جذر9', 'جذر 9', '3', 'ثلاثة'], marks: 1, answer: <><F>√9 = 3</F> وحده عدد طبيعي؛ و <F>√5</F> غير ناطق، و <F ltr>−3</F> صحيح سالب.</> }],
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
                    prompt: <>احسب <span className="app-end"><F>(√5)² − √36</F>.</span></>,
                    fields: [{ id: 's3q1', label: 'الناتج', accept: ['-1', '−1'], target: '-1', marks: 2, answer: <><F>(√5)² = 5</F> و <F>√36 = 6</F>، إذن <span className="app-end"><F>5 − 6 = −1</F>.</span></> }],
                },
                {
                    prompt: <>قارن <F>√5</F> و <span className="app-end"><F>2,2</F>.</span> اكتب العدد الأكبر.</>,
                    fields: [{ id: 's3q2', label: 'الأكبر', accept: ['√5', 'جذر5', 'جذر 5', 'sqrt5'], marks: 2, answer: <><F>2,2² = 4,84</F> و <F>5 &gt; 4,84</F>، إذن <span className="app-end"><F>√5 &gt; 2,2</F>.</span></> }],
                },
                {
                    prompt: <>برّر: هل العدد <F>π</F> عدد ناطق؟ اكتب: نعم أو لا.</>,
                    fields: [{ id: 's3q3', label: 'الجواب', accept: ['لا', 'غير ناطق', 'no', 'non'], marks: 3, answer: <>لا. <F>π</F> غير ناطق، لأن توسيعه العشري غير منتهٍ وغير دوري، فلا يمكن كتابته كسراً ببسط ومقام صحيحين.</> }],
                },
            ],
        },
    ],
};

const fr: Exam = {
    title: 'Petit examen — Les nombres réels',
    fact: 'Mathématiques · Unité 1 · Les nombres réels',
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
                    prompt: <>Le nombre <F ltr>−7</F> est un entier négatif. Quel est le plus petit des quatre ensembles auquel il appartient ? Écrivez : naturel, entier, rationnel ou réel.</>,
                    fields: [{ id: 's1q1', label: 'Ensemble', accept: ['entier', 'entiers', 'z', 'ℤ'], marks: 1.5, answer: <>Les entiers : <F ltr>−7</F> est entier mais pas naturel, car il est négatif.</> }],
                },
                {
                    prompt: <>Le nombre <F ltr>0,454545…</F> a un développement décimal périodique. Écrivez-le sous forme de fraction irréductible.</>,
                    fields: [{ id: 's1q2', label: 'Fraction', accept: ['5/11'], marks: 1.5, answer: <><F>100x = 45,454545…</F> et <F>x = 0,454545…</F>, donc <F>99x = 45</F> et <span className="app-end"><F>x = 45/99 = 5/11</F>.</span></> }],
                },
                {
                    prompt: <>Lequel est le plus grand : <F>√50</F> ou <F>7</F> ? Écrivez le plus grand.</>,
                    fields: [{ id: 's1q3', label: 'Le plus grand', accept: ['√50', 'racine50', 'sqrt50'], marks: 1.5, answer: <><F>√50</F> est plus grand, car <F>50 &gt; 49</F> donc <span className="app-end"><F>√50 &gt; √49 = 7</F>.</span></> }],
                },
                {
                    prompt: <>Calculez <span className="app-end"><F>|2 − 9|</F>.</span></>,
                    fields: [{ id: 's1q4', label: 'Résultat', accept: ['7'], target: '7', marks: 1.5, answer: <><F>2 − 9 = −7</F> et <F>|−7| = 7</F>, car la valeur absolue est une distance à zéro.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'Exercice 2',
            marks: 7,
            lead: 'Complétez les cases vides du tableau (1 point par case), puis répondez à la question.',
            table: {
                head: ['Nombre', 'Rationnel ou non ?', 'Plus petit ensemble'],
                rows: [
                    ['√5', { id: 's2r1a', label: 'Nature de √5', accept: ['non rationnel', 'irrationnel', 'non', 'irrational'], marks: 1, answer: <>Non rationnel : son développement décimal est illimité et non périodique.</> }, { id: 's2r1b', label: 'Ensemble de √5', accept: ['réel', 'reel', 'r', 'ℝ'], marks: 1, answer: <>Réel, car tout irrationnel est un réel.</> }],
                    ['−3', { id: 's2r2a', label: 'Nature de −3', accept: ['rationnel', 'q', 'ℚ'], marks: 1, answer: <>Rationnel : <F ltr>−3 = −3/1</F>, quotient de deux entiers.</> }, { id: 's2r2b', label: 'Ensemble de −3', accept: ['entier', 'entiers', 'z', 'ℤ'], marks: 1, answer: <>Entier : c’est le plus petit ensemble qui le contient.</> }],
                    ['√9', { id: 's2r3a', label: 'Nature de √9', accept: ['rationnel', 'q', 'ℚ'], marks: 1, answer: <><F>√9 = 3</F>, donc il est rationnel.</> }, { id: 's2r3b', label: 'Ensemble de √9', accept: ['naturel', 'entier naturel', 'n', 'ℕ'], marks: 1, answer: <><F>√9 = 3</F>, c’est un entier naturel.</> }],
                ],
            },
            questions: [
                {
                    prompt: <>Lequel des trois nombres est un entier naturel ?</>,
                    fields: [{ id: 's2q1', label: 'Réponse', accept: ['√9', 'racine9', '3', 'trois'], marks: 1, answer: <><F>√9 = 3</F> seul est un entier naturel ; <F>√5</F> est irrationnel et <F ltr>−3</F> est un entier négatif.</> }],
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
                    prompt: <>Calculez <span className="app-end"><F>(√5)² − √36</F>.</span></>,
                    fields: [{ id: 's3q1', label: 'Résultat', accept: ['-1', '−1'], target: '-1', marks: 2, answer: <><F>(√5)² = 5</F> et <F>√36 = 6</F>, donc <span className="app-end"><F>5 − 6 = −1</F>.</span></> }],
                },
                {
                    prompt: <>Comparez <F>√5</F> et <span className="app-end"><F>2,2</F>.</span> Écrivez le plus grand.</>,
                    fields: [{ id: 's3q2', label: 'Le plus grand', accept: ['√5', 'racine5', 'sqrt5'], marks: 2, answer: <><F>2,2² = 4,84</F> et <F>5 &gt; 4,84</F>, donc <span className="app-end"><F>√5 &gt; 2,2</F>.</span></> }],
                },
                {
                    prompt: <>Justifiez : le nombre <F>π</F> est-il rationnel ? Écrivez : oui ou non.</>,
                    fields: [{ id: 's3q3', label: 'Réponse', accept: ['non', 'no', 'irrationnel'], marks: 3, answer: <>Non. <F>π</F> est irrationnel : son développement décimal est illimité et non périodique, il ne s’écrit pas comme quotient de deux entiers.</> }],
                },
            ],
        },
    ],
};

const en: Exam = {
    title: 'Small exam — Real numbers',
    fact: 'Mathematics · Unit 1 · Real numbers',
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
                    prompt: <>The number <F ltr>−7</F> is a negative integer. What is the smallest of the four sets it belongs to? Write: natural, integer, rational or real.</>,
                    fields: [{ id: 's1q1', label: 'Set', accept: ['integer', 'integers', 'z', 'ℤ'], marks: 1.5, answer: <>The integers: <F ltr>−7</F> is an integer but not a natural number, because it is negative.</> }],
                },
                {
                    prompt: <>The number <F ltr>0,454545…</F> has a repeating decimal. Write it as a fraction in its simplest form.</>,
                    fields: [{ id: 's1q2', label: 'Fraction', accept: ['5/11'], marks: 1.5, answer: <><F>100x = 45,454545…</F> and <F>x = 0,454545…</F>, so <F>99x = 45</F> and <span className="app-end"><F>x = 45/99 = 5/11</F>.</span></> }],
                },
                {
                    prompt: <>Which is larger: <F>√50</F> or <F>7</F>? Write the larger one.</>,
                    fields: [{ id: 's1q3', label: 'Larger', accept: ['√50', 'sqrt50', 'root50'], marks: 1.5, answer: <><F>√50</F> is larger, because <F>50 &gt; 49</F> so <span className="app-end"><F>√50 &gt; √49 = 7</F>.</span></> }],
                },
                {
                    prompt: <>Work out <span className="app-end"><F>|2 − 9|</F>.</span></>,
                    fields: [{ id: 's1q4', label: 'Result', accept: ['7'], target: '7', marks: 1.5, answer: <><F>2 − 9 = −7</F> and <F>|−7| = 7</F>, because absolute value is a distance from zero.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'Exercise 2',
            marks: 7,
            lead: 'Fill in the empty cells of the table (1 mark each), then answer the question below it.',
            table: {
                head: ['Number', 'Rational or not?', 'Smallest set'],
                rows: [
                    ['√5', { id: 's2r1a', label: 'Nature of √5', accept: ['irrational', 'not rational', 'no'], marks: 1, answer: <>Irrational: its decimal expansion is endless and non-repeating.</> }, { id: 's2r1b', label: 'Set of √5', accept: ['real', 'reals', 'r', 'ℝ'], marks: 1, answer: <>Real, because every irrational number is real.</> }],
                    ['−3', { id: 's2r2a', label: 'Nature of −3', accept: ['rational', 'q', 'ℚ'], marks: 1, answer: <>Rational: <F ltr>−3 = −3/1</F>, a quotient of two integers.</> }, { id: 's2r2b', label: 'Set of −3', accept: ['integer', 'integers', 'z', 'ℤ'], marks: 1, answer: <>Integer: the smallest set that contains it.</> }],
                    ['√9', { id: 's2r3a', label: 'Nature of √9', accept: ['rational', 'q', 'ℚ'], marks: 1, answer: <><F>√9 = 3</F>, so it is rational.</> }, { id: 's2r3b', label: 'Set of √9', accept: ['natural', 'natural number', 'n', 'ℕ'], marks: 1, answer: <><F>√9 = 3</F>, a natural number.</> }],
                ],
            },
            questions: [
                {
                    prompt: <>Which of the three numbers is a natural number?</>,
                    fields: [{ id: 's2q1', label: 'Answer', accept: ['√9', 'sqrt9', '3', 'three'], marks: 1, answer: <><F>√9 = 3</F> alone is a natural number; <F>√5</F> is irrational and <F ltr>−3</F> is a negative integer.</> }],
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
                    prompt: <>Work out <span className="app-end"><F>(√5)² − √36</F>.</span></>,
                    fields: [{ id: 's3q1', label: 'Result', accept: ['-1', '−1'], target: '-1', marks: 2, answer: <><F>(√5)² = 5</F> and <F>√36 = 6</F>, so <span className="app-end"><F>5 − 6 = −1</F>.</span></> }],
                },
                {
                    prompt: <>Compare <F>√5</F> and <span className="app-end"><F>2.2</F>.</span> Write the larger one.</>,
                    fields: [{ id: 's3q2', label: 'Larger', accept: ['√5', 'sqrt5', 'root5'], marks: 2, answer: <><F>2.2² = 4.84</F> and <F>5 &gt; 4.84</F>, so <span className="app-end"><F>√5 &gt; 2.2</F>.</span></> }],
                },
                {
                    prompt: <>Explain: is <F>π</F> a rational number? Write: yes or no.</>,
                    fields: [{ id: 's3q3', label: 'Answer', accept: ['no', 'non', 'irrational'], marks: 3, answer: <>No. <F>π</F> is irrational: its decimal expansion is endless and non-repeating, so it cannot be written as a quotient of two integers.</> }],
                },
            ],
        },
    ],
};

export const m1Exam = { ar, fr, en };
