import React from 'react';
import { F } from '../lesson';
import { Exam } from '../exam';

/* Mathematics unit 3, a school-style mini exam: three exercises, 20 marks, 30 minutes. */

const ar: Exam = {
    title: 'امتحان صغير — المستقيمات والدوائر',
    fact: 'رياضيات · الوحدة 3 · المستقيمات والدوائر',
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
                    prompt: <>دائرة نصف قطرها <F>4</F>، ومستقيم بعده عن المركز <span className="app-end"><F>6</F>.</span> كم نقطة مشتركة بينهما؟</>,
                    fields: [{ id: 's1q1', label: 'عدد النقاط', accept: ['0', 'صفر', '٠', 'لا شيء', 'لاشيء'], target: '0', marks: 1.5, answer: <><F>6 &gt; 4</F> أي <F>d &gt; r</F>، فالمستقيم خارج الدائرة ولا نقطة مشتركة.</> }],
                },
                {
                    prompt: <>دائرة نصف قطرها <F>5</F>، ومستقيم بعده عن المركز <span className="app-end"><F>5</F>.</span> كم نقطة مشتركة بينهما؟</>,
                    fields: [{ id: 's1q2', label: 'عدد النقاط', accept: ['1', 'واحدة', 'نقطة واحدة', '١'], target: '1', marks: 1.5, answer: <><F>d = r = 5</F>، فالمستقيم مماس ونقطة التماس واحدة.</> }],
                },
                {
                    prompt: <>وتر في دائرة نصف قطرها <F>10</F> يبعد عن المركز <span className="app-end"><F>6</F>.</span> ما طول الوتر؟</>,
                    fields: [{ id: 's1q3', label: 'طول الوتر', accept: ['16'], target: '16', marks: 1.5, answer: <>نصف الوتر <F>√(100 − 36) = 8</F>، فالوتر <span className="app-end"><F>2 × 8 = 16</F>.</span></> }],
                },
                {
                    prompt: <>من نقطة <F>M</F> خارج دائرة نصف قطرها <F>5</F>، <span className="app-end"><F>OM = 13</F>.</span> ما طول المماس من <F>M</F>؟</>,
                    fields: [{ id: 's1q4', label: 'طول المماس', accept: ['12'], target: '12', marks: 1.5, answer: <><F>MA² = 169 − 25 = 144</F> إذن <F>MA = 12</F>.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'التمرين الثاني',
            marks: 7,
            lead: <>أكمل الجدول (علامة لكل خانة)، ثم أجب عن السؤال بعده. الدائرة نصف قطرها <F>6</F> في الصفوف الثلاثة.</>,
            table: {
                head: ['البعد d', 'الوضع', 'عدد النقاط المشتركة'],
                rows: [
                    ['2', { id: 's2r1a', label: 'وضع d=2', accept: ['قاطع', 'قاطعة', 'secant'], marks: 1, answer: <><F>2 &lt; 6</F>، فالمستقيم قاطع.</> }, { id: 's2r1b', label: 'نقاط d=2', accept: ['2', 'اثنان', 'اثنتان', '٢'], target: '2', marks: 1, answer: <>نقطتان مشتركتان.</> }],
                    ['6', { id: 's2r2a', label: 'وضع d=6', accept: ['مماس', 'مماسة', 'tangent'], marks: 1, answer: <><F>d = r</F>، فالمستقيم مماس.</> }, { id: 's2r2b', label: 'نقاط d=6', accept: ['1', 'واحدة', '١'], target: '1', marks: 1, answer: <>نقطة واحدة، نقطة التماس.</> }],
                    ['9', { id: 's2r3a', label: 'وضع d=9', accept: ['خارجي', 'خارج الدائرة', 'لا يتقاطع'], marks: 1, answer: <><F>9 &gt; 6</F>، فالمستقيم خارج الدائرة.</> }, { id: 's2r3b', label: 'نقاط d=9', accept: ['0', 'صفر', '٠'], target: '0', marks: 1, answer: <>لا نقطة مشتركة.</> }],
                ],
            },
            questions: [
                {
                    prompt: <>في الحالة الثانية، ما قياس الزاوية بين نصف القطر عند نقطة التماس والمستقيم؟ (بالدرجات)</>,
                    fields: [{ id: 's2q1', label: 'الزاوية', accept: ['90', '90°', '٩٠'], target: '90', marks: 1, answer: <>المماس عمودي على نصف القطر عند نقطة التماس، فالزاوية <F>90°</F>.</> }],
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
                    prompt: <>دائرة نصف قطرها <F>13</F>، ووتر فيها يبعد عن المركز <span className="app-end"><F>5</F>.</span> ما طول الوتر؟</>,
                    fields: [{ id: 's3q1', label: 'طول الوتر', accept: ['24'], target: '24', marks: 2, answer: <>نصف الوتر <F>√(169 − 25) = 12</F>، فالوتر <span className="app-end"><F>24</F>.</span></> }],
                },
                {
                    prompt: <>من نقطة <F>M</F> خارج دائرة نصف قطرها <F>7</F>، <span className="app-end"><F>OM = 25</F>.</span> ما طول المماس من <F>M</F>؟</>,
                    fields: [{ id: 's3q2', label: 'طول المماس', accept: ['24'], target: '24', marks: 2, answer: <><F>MA² = 625 − 49 = 576</F> إذن <F>MA = 24</F>.</> }],
                },
                {
                    prompt: <>برّر: هل يمكن أن يقطع مستقيم دائرة في ثلاث نقاط؟ اكتب: نعم أو لا.</>,
                    fields: [{ id: 's3q3', label: 'الجواب', accept: ['لا', 'no', 'non'], marks: 3, answer: <>لا. الحالات الممكنة ثلاث فقط: صفر أو نقطة واحدة أو نقطتان؛ فالمستقيم لا يقطع الدائرة في أكثر من نقطتين.</> }],
                },
            ],
        },
    ],
};

const fr: Exam = {
    title: 'Petit examen — Droites et cercles',
    fact: 'Mathématiques · Unité 3 · Droites et cercles',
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
                    prompt: <>Un cercle a pour rayon <F>4</F> et une droite est à la distance <span className="app-end"><F>6</F></span> de son centre. Combien ont-ils de points communs ?</>,
                    fields: [{ id: 's1q1', label: 'Points communs', accept: ['0', 'zéro', 'aucun'], target: '0', marks: 1.5, answer: <><F>6 &gt; 4</F>, donc <F>d &gt; r</F> : la droite est extérieure au cercle, aucun point commun.</> }],
                },
                {
                    prompt: <>Un cercle a pour rayon <F>5</F> et une droite est à la distance <span className="app-end"><F>5</F></span> de son centre. Combien ont-ils de points communs ?</>,
                    fields: [{ id: 's1q2', label: 'Points communs', accept: ['1', 'un', 'une'], target: '1', marks: 1.5, answer: <><F>d = r = 5</F> : la droite est tangente, un seul point commun.</> }],
                },
                {
                    prompt: <>Une corde d’un cercle de rayon <F>10</F> est à la distance <span className="app-end"><F>6</F></span> du centre. Quelle est la longueur de la corde ?</>,
                    fields: [{ id: 's1q3', label: 'Longueur', accept: ['16'], target: '16', marks: 1.5, answer: <>La demi-corde vaut <F>√(100 − 36) = 8</F>, donc la corde vaut <span className="app-end"><F>2 × 8 = 16</F>.</span></> }],
                },
                {
                    prompt: <>D’un point <F>M</F> extérieur à un cercle de rayon <F>5</F>, on a <span className="app-end"><F>OM = 13</F>.</span> Quelle est la longueur de la tangente issue de <F>M</F> ?</>,
                    fields: [{ id: 's1q4', label: 'Longueur', accept: ['12'], target: '12', marks: 1.5, answer: <><F>MA² = 169 − 25 = 144</F>, donc <F>MA = 12</F>.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'Exercice 2',
            marks: 7,
            lead: <>Complétez le tableau (1 point par case), puis répondez à la question. Le rayon du cercle est <F>6</F> dans les trois lignes.</>,
            table: {
                head: ['Distance d', 'Position', 'Points communs'],
                rows: [
                    ['2', { id: 's2r1a', label: 'Position d=2', accept: ['sécante', 'secante', 'sécant'], marks: 1, answer: <><F>2 &lt; 6</F> : la droite est sécante.</> }, { id: 's2r1b', label: 'Points d=2', accept: ['2', 'deux'], target: '2', marks: 1, answer: <>Deux points communs.</> }],
                    ['6', { id: 's2r2a', label: 'Position d=6', accept: ['tangente', 'tangent'], marks: 1, answer: <><F>d = r</F> : la droite est tangente.</> }, { id: 's2r2b', label: 'Points d=6', accept: ['1', 'un'], target: '1', marks: 1, answer: <>Un seul point, le point de contact.</> }],
                    ['9', { id: 's2r3a', label: 'Position d=9', accept: ['extérieure', 'exterieure', 'extérieur', 'aucune'], marks: 1, answer: <><F>9 &gt; 6</F> : la droite est extérieure au cercle.</> }, { id: 's2r3b', label: 'Points d=9', accept: ['0', 'zéro', 'aucun'], target: '0', marks: 1, answer: <>Aucun point commun.</> }],
                ],
            },
            questions: [
                {
                    prompt: <>Dans le deuxième cas, quelle est la mesure de l’angle entre le rayon au point de contact et la droite ? (en degrés)</>,
                    fields: [{ id: 's2q1', label: 'Angle', accept: ['90', '90°'], target: '90', marks: 1, answer: <>La tangente est perpendiculaire au rayon au point de contact : l’angle mesure <F>90°</F>.</> }],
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
                    prompt: <>Une corde d’un cercle de rayon <F>13</F> est à la distance <span className="app-end"><F>5</F></span> du centre. Quelle est sa longueur ?</>,
                    fields: [{ id: 's3q1', label: 'Longueur', accept: ['24'], target: '24', marks: 2, answer: <>La demi-corde vaut <F>√(169 − 25) = 12</F>, donc la corde vaut <span className="app-end"><F>24</F>.</span></> }],
                },
                {
                    prompt: <>D’un point <F>M</F> extérieur à un cercle de rayon <F>7</F>, on a <span className="app-end"><F>OM = 25</F>.</span> Quelle est la longueur de la tangente issue de <F>M</F> ?</>,
                    fields: [{ id: 's3q2', label: 'Longueur', accept: ['24'], target: '24', marks: 2, answer: <><F>MA² = 625 − 49 = 576</F>, donc <F>MA = 24</F>.</> }],
                },
                {
                    prompt: <>Justifiez : une droite peut-elle couper un cercle en trois points ? Écrivez : oui ou non.</>,
                    fields: [{ id: 's3q3', label: 'Réponse', accept: ['non', 'no'], marks: 3, answer: <>Non. Il n’y a que trois cas possibles : aucun point, un point ou deux points ; une droite ne coupe pas un cercle en plus de deux points.</> }],
                },
            ],
        },
    ],
};

const en: Exam = {
    title: 'Small exam — Lines and circles',
    fact: 'Mathematics · Unit 3 · Lines and circles',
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
                    prompt: <>A circle has radius <F>4</F> and a line is at distance <span className="app-end"><F>6</F></span> from its centre. How many points do they share?</>,
                    fields: [{ id: 's1q1', label: 'Points', accept: ['0', 'zero', 'none'], target: '0', marks: 1.5, answer: <><F>6 &gt; 4</F>, so <F>d &gt; r</F>: the line lies outside the circle, no common point.</> }],
                },
                {
                    prompt: <>A circle has radius <F>5</F> and a line is at distance <span className="app-end"><F>5</F></span> from its centre. How many points do they share?</>,
                    fields: [{ id: 's1q2', label: 'Points', accept: ['1', 'one'], target: '1', marks: 1.5, answer: <><F>d = r = 5</F>: the line is a tangent, so exactly one common point.</> }],
                },
                {
                    prompt: <>A chord of a circle of radius <F>10</F> is at distance <span className="app-end"><F>6</F></span> from the centre. What is the length of the chord?</>,
                    fields: [{ id: 's1q3', label: 'Length', accept: ['16'], target: '16', marks: 1.5, answer: <>Half the chord is <F>√(100 − 36) = 8</F>, so the chord is <span className="app-end"><F>2 × 8 = 16</F>.</span></> }],
                },
                {
                    prompt: <>From a point <F>M</F> outside a circle of radius <F>5</F>, <span className="app-end"><F>OM = 13</F>.</span> What is the length of the tangent from <F>M</F>?</>,
                    fields: [{ id: 's1q4', label: 'Length', accept: ['12'], target: '12', marks: 1.5, answer: <><F>MA² = 169 − 25 = 144</F>, so <F>MA = 12</F>.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'Exercise 2',
            marks: 7,
            lead: <>Complete the table (1 mark per cell), then answer the question. The radius is <F>6</F> in all three rows.</>,
            table: {
                head: ['Distance d', 'Position', 'Common points'],
                rows: [
                    ['2', { id: 's2r1a', label: 'Position d=2', accept: ['secant', 'sécante', 'cuts'], marks: 1, answer: <><F>2 &lt; 6</F>: the line is a secant.</> }, { id: 's2r1b', label: 'Points d=2', accept: ['2', 'two'], target: '2', marks: 1, answer: <>Two common points.</> }],
                    ['6', { id: 's2r2a', label: 'Position d=6', accept: ['tangent'], marks: 1, answer: <><F>d = r</F>: the line is a tangent.</> }, { id: 's2r2b', label: 'Points d=6', accept: ['1', 'one'], target: '1', marks: 1, answer: <>One point only, the point of contact.</> }],
                    ['9', { id: 's2r3a', label: 'Position d=9', accept: ['outside', 'exterior', 'none'], marks: 1, answer: <><F>9 &gt; 6</F>: the line is outside the circle.</> }, { id: 's2r3b', label: 'Points d=9', accept: ['0', 'zero', 'none'], target: '0', marks: 1, answer: <>No common point.</> }],
                ],
            },
            questions: [
                {
                    prompt: <>In the second case, what is the angle between the radius at the point of contact and the line? (in degrees)</>,
                    fields: [{ id: 's2q1', label: 'Angle', accept: ['90', '90°'], target: '90', marks: 1, answer: <>The tangent is perpendicular to the radius at the point of contact: the angle is <F>90°</F>.</> }],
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
                    prompt: <>A chord of a circle of radius <F>13</F> is at distance <span className="app-end"><F>5</F></span> from the centre. What is its length?</>,
                    fields: [{ id: 's3q1', label: 'Length', accept: ['24'], target: '24', marks: 2, answer: <>Half the chord is <F>√(169 − 25) = 12</F>, so the chord is <span className="app-end"><F>24</F>.</span></> }],
                },
                {
                    prompt: <>From a point <F>M</F> outside a circle of radius <F>7</F>, <span className="app-end"><F>OM = 25</F>.</span> What is the length of the tangent from <F>M</F>?</>,
                    fields: [{ id: 's3q2', label: 'Length', accept: ['24'], target: '24', marks: 2, answer: <><F>MA² = 625 − 49 = 576</F>, so <F>MA = 24</F>.</> }],
                },
                {
                    prompt: <>Explain: can a line cut a circle at three points? Write: yes or no.</>,
                    fields: [{ id: 's3q3', label: 'Answer', accept: ['no', 'non'], marks: 3, answer: <>No. Only three cases exist: no point, one point or two points; a line never meets a circle at more than two points.</> }],
                },
            ],
        },
    ],
};

export const m3Exam = { ar, fr, en };
