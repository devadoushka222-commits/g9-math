import React from 'react';
import { F } from '../lesson';
import { Exam } from '../exam';

/* Mathematics unit 4, a school-style mini exam: three exercises, 20 marks, 30 minutes. */

const ar: Exam = {
    title: 'امتحان صغير — التناسب والمعلم',
    fact: 'رياضيات · الوحدة 4 · التناسب والمعلم',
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
                    prompt: <>ثمن <F>5</F> كتب متناسب مع عددها، والثمن <span className="app-end"><F>15</F></span> دولاراً. ما معامل التناسب، أي ثمن الكتاب الواحد؟</>,
                    fields: [{ id: 's1q1', label: 'المعامل', accept: ['3', 'ثلاثة', '٣'], target: '3', marks: 1.5, answer: <><F>k = 15/5 = 3</F>، فثمن الكتاب <F>3</F> دولارات.</> }],
                },
                {
                    prompt: <>في جدول تناسب: <F>x = 2</F> يقابلها <span className="app-end"><F>y = 7</F>.</span> ما قيمة <F>y</F> عندما <F>x = 8</F>؟</>,
                    fields: [{ id: 's1q2', label: 'y', accept: ['28'], target: '28', marks: 1.5, answer: <><F>k = 7/2 = 3,5</F> و <F>y = 3,5 × 8 = 28</F>.</> }],
                },
                {
                    prompt: <>مستقيم التناسب <F>y = kx</F> يمر بالنقطة <span className="app-end"><F>(6 ; 15)</F>.</span> ما قيمة <F>k</F>؟</>,
                    fields: [{ id: 's1q3', label: 'k', accept: ['2.5', '2,5', '5/2'], target: '2.5', marks: 1.5, answer: <><F>15 = k × 6</F> إذن <F>k = 15/6 = 2,5</F>.</> }],
                },
                {
                    prompt: <>من العلاقة <F>y = −3x</F>، ما قيمة <F>y</F> عندما <F>x = 4</F>؟</>,
                    fields: [{ id: 's1q4', label: 'y', accept: ['-12', '−12'], target: '-12', marks: 1.5, answer: <><F>y = −3 × 4 = −12</F>، والمستقيم هابط لأن <F>k &lt; 0</F>.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'التمرين الثاني',
            marks: 7,
            lead: 'الجدول جدول تناسب. أكمل الخانات الفارغة (علامة لكل خانة)، ثم أجب عن السؤالين.',
            table: {
                head: ['x', '3', '5', '8'],
                rows: [['y', { id: 's2c1', label: 'y عند 3', accept: ['9'], target: '9', marks: 1, answer: <><F>k = 3</F> و <F>3 × 3 = 9</F>.</> }, { id: 's2c2', label: 'y عند 5', accept: ['15'], target: '15', marks: 1, answer: <><F>3 × 5 = 15</F>.</> }, { id: 's2c3', label: 'y عند 8', accept: ['24'], target: '24', marks: 1, answer: <><F>3 × 8 = 24</F>.</> }]],
            },
            questions: [
                {
                    prompt: <>ما معامل التناسب <F>k</F> في هذا الجدول؟</>,
                    fields: [{ id: 's2q1', label: 'k', accept: ['3', 'ثلاثة'], target: '3', marks: 1.5, answer: <>نقسم أي قيمة على ما يقابلها: <F>9/3 = 3</F>، فالمعامل <F>3</F>.</> }],
                },
                {
                    prompt: <>هل تنتمي النقطة <F>(7 ; 21)</F> إلى المستقيم الذي يمثّل هذا التناسب؟</>,
                    fields: [{ id: 's2q2', label: 'الجواب', accept: ['نعم', 'yes', 'oui', 'تنتمي'], marks: 1.5, answer: <><F>3 × 7 = 21</F>، فالنقطة تحقق <F>y = 3x</F> وتنتمي إلى المستقيم.</> }],
                },
                {
                    prompt: <>ما قيمة <F>y</F> عندما <F>x = 10</F>؟</>,
                    fields: [{ id: 's2q3', label: 'y', accept: ['30'], target: '30', marks: 1, answer: <><F>3 × 10 = 30</F>.</> }],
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
                    prompt: <>سيارة تسير بسرعة ثابتة فقطعت <F>240</F> كيلومتراً في <F>3</F> ساعات. كم كيلومتراً تقطع في <F>5</F> ساعات بالسرعة نفسها؟</>,
                    fields: [{ id: 's3q1', label: 'المسافة', accept: ['400'], target: '400', marks: 2, answer: <>في الساعة <F>240/3 = 80</F> كيلومتراً، وفي <F>5</F> ساعات <F>80 × 5 = 400</F> كيلومتر.</> }],
                },
                {
                    prompt: <>ثمن البنزين متناسب مع عدد اللترات: <F>4</F> لترات بـ <F>8</F> دولارات. كم لتراً نشتري بـ <F>30</F> دولاراً؟</>,
                    fields: [{ id: 's3q2', label: 'اللترات', accept: ['15'], target: '15', marks: 2, answer: <><F>k = 8/4 = 2</F> دولاراً لللتر، و <F>x = 30/2 = 15</F> لتراً.</> }],
                },
                {
                    prompt: <>برّر: هل المستقيم المار بالنقطتين <F>(0 ; 2)</F> و <F>(1 ; 5)</F> تمثيل بياني لتناسب؟ اكتب: نعم أو لا.</>,
                    fields: [{ id: 's3q3', label: 'الجواب', accept: ['لا', 'no', 'non'], marks: 3, answer: <>لا. المستقيم يقطع محور التراتيب في <F>2</F> ولا يمر بالمبدأ <F>O(0 ; 0)</F>، فمعادلته <F>y = 3x + 2</F> وليست من الشكل <F>y = kx</F>.</> }],
                },
            ],
        },
    ],
};

const fr: Exam = {
    title: 'Petit examen — Proportionnalité et repère',
    fact: 'Mathématiques · Unité 4 · Proportionnalité et repère',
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
                    prompt: <>Le prix de <F>5</F> livres est proportionnel à leur nombre, et vaut <span className="app-end"><F>15</F></span> dollars. Quel est le coefficient de proportionnalité, c’est-à-dire le prix d’un livre ?</>,
                    fields: [{ id: 's1q1', label: 'Coefficient', accept: ['3', 'trois'], target: '3', marks: 1.5, answer: <><F>k = 15/5 = 3</F> : un livre coûte <F>3</F> dollars.</> }],
                },
                {
                    prompt: <>Dans un tableau de proportionnalité, <F>x = 2</F> correspond à <span className="app-end"><F>y = 7</F>.</span> Quelle est la valeur de <F>y</F> quand <F>x = 8</F> ?</>,
                    fields: [{ id: 's1q2', label: 'y', accept: ['28'], target: '28', marks: 1.5, answer: <><F>k = 7/2 = 3,5</F> et <F>y = 3,5 × 8 = 28</F>.</> }],
                },
                {
                    prompt: <>La droite de proportionnalité <F>y = kx</F> passe par le point <span className="app-end"><F>(6 ; 15)</F>.</span> Quelle est la valeur de <F>k</F> ?</>,
                    fields: [{ id: 's1q3', label: 'k', accept: ['2.5', '2,5', '5/2'], target: '2.5', marks: 1.5, answer: <><F>15 = k × 6</F>, donc <F>k = 15/6 = 2,5</F>.</> }],
                },
                {
                    prompt: <>Avec <F>y = −3x</F>, quelle est la valeur de <F>y</F> quand <F>x = 4</F> ?</>,
                    fields: [{ id: 's1q4', label: 'y', accept: ['-12', '−12'], target: '-12', marks: 1.5, answer: <><F>y = −3 × 4 = −12</F>, et la droite descend car <F>k &lt; 0</F>.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'Exercice 2',
            marks: 7,
            lead: 'Le tableau est un tableau de proportionnalité. Complétez les cases vides (1 point par case), puis répondez aux deux questions.',
            table: {
                head: ['x', '3', '5', '8'],
                rows: [['y', { id: 's2c1', label: 'y pour 3', accept: ['9'], target: '9', marks: 1, answer: <><F>k = 3</F> et <F>3 × 3 = 9</F>.</> }, { id: 's2c2', label: 'y pour 5', accept: ['15'], target: '15', marks: 1, answer: <><F>3 × 5 = 15</F>.</> }, { id: 's2c3', label: 'y pour 8', accept: ['24'], target: '24', marks: 1, answer: <><F>3 × 8 = 24</F>.</> }]],
            },
            questions: [
                {
                    prompt: <>Quel est le coefficient de proportionnalité <F>k</F> de ce tableau ?</>,
                    fields: [{ id: 's2q1', label: 'k', accept: ['3', 'trois'], target: '3', marks: 1.5, answer: <>On divise une valeur par celle qui lui correspond : <F>9/3 = 3</F>, le coefficient est <F>3</F>.</> }],
                },
                {
                    prompt: <>Le point <F>(7 ; 21)</F> appartient-il à la droite qui représente cette proportionnalité ?</>,
                    fields: [{ id: 's2q2', label: 'Réponse', accept: ['oui', 'yes', 'appartient'], marks: 1.5, answer: <><F>3 × 7 = 21</F> : le point vérifie <F>y = 3x</F>, il appartient à la droite.</> }],
                },
                {
                    prompt: <>Quelle est la valeur de <F>y</F> quand <F>x = 10</F> ?</>,
                    fields: [{ id: 's2q3', label: 'y', accept: ['30'], target: '30', marks: 1, answer: <><F>3 × 10 = 30</F>.</> }],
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
                    prompt: <>Une voiture roule à vitesse constante et parcourt <F>240</F> kilomètres en <F>3</F> heures. Combien de kilomètres parcourt-elle en <F>5</F> heures à la même vitesse ?</>,
                    fields: [{ id: 's3q1', label: 'Distance', accept: ['400'], target: '400', marks: 2, answer: <>En une heure : <F>240/3 = 80</F> km, donc en <F>5</F> heures : <F>80 × 5 = 400</F> km.</> }],
                },
                {
                    prompt: <>Le prix de l’essence est proportionnel au nombre de litres : <F>4</F> litres coûtent <F>8</F> dollars. Combien de litres achète-t-on avec <F>30</F> dollars ?</>,
                    fields: [{ id: 's3q2', label: 'Litres', accept: ['15'], target: '15', marks: 2, answer: <><F>k = 8/4 = 2</F> dollars le litre, et <F>x = 30/2 = 15</F> litres.</> }],
                },
                {
                    prompt: <>Justifiez : la droite passant par <F>(0 ; 2)</F> et <F>(1 ; 5)</F> est-elle la représentation d’une proportionnalité ? Écrivez : oui ou non.</>,
                    fields: [{ id: 's3q3', label: 'Réponse', accept: ['non', 'no'], marks: 3, answer: <>Non. La droite coupe l’axe des ordonnées en <F>2</F> et ne passe pas par l’origine <F>O(0 ; 0)</F> : son équation est <F>y = 3x + 2</F>, pas <F>y = kx</F>.</> }],
                },
            ],
        },
    ],
};

const en: Exam = {
    title: 'Small exam — Proportion and coordinates',
    fact: 'Mathematics · Unit 4 · Proportion and coordinates',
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
                    prompt: <>The price of <F>5</F> books is proportional to their number and is <span className="app-end"><F>15</F></span> dollars. What is the constant of proportionality, that is the price of one book?</>,
                    fields: [{ id: 's1q1', label: 'Constant', accept: ['3', 'three'], target: '3', marks: 1.5, answer: <><F>k = 15/5 = 3</F>: one book costs <F>3</F> dollars.</> }],
                },
                {
                    prompt: <>In a proportion table, <F>x = 2</F> goes with <span className="app-end"><F>y = 7</F>.</span> What is <F>y</F> when <F>x = 8</F>?</>,
                    fields: [{ id: 's1q2', label: 'y', accept: ['28'], target: '28', marks: 1.5, answer: <><F>k = 7/2 = 3.5</F> and <F>y = 3.5 × 8 = 28</F>.</> }],
                },
                {
                    prompt: <>The proportionality line <F>y = kx</F> passes through <span className="app-end"><F>(6 ; 15)</F>.</span> What is <F>k</F>?</>,
                    fields: [{ id: 's1q3', label: 'k', accept: ['2.5', '2,5', '5/2'], target: '2.5', marks: 1.5, answer: <><F>15 = k × 6</F>, so <F>k = 15/6 = 2.5</F>.</> }],
                },
                {
                    prompt: <>With <F>y = −3x</F>, what is <F>y</F> when <F>x = 4</F>?</>,
                    fields: [{ id: 's1q4', label: 'y', accept: ['-12', '−12'], target: '-12', marks: 1.5, answer: <><F>y = −3 × 4 = −12</F>, and the line goes down because <F>k &lt; 0</F>.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'Exercise 2',
            marks: 7,
            lead: 'The table is a proportion table. Fill in the empty cells (1 mark each), then answer the two questions.',
            table: {
                head: ['x', '3', '5', '8'],
                rows: [['y', { id: 's2c1', label: 'y at 3', accept: ['9'], target: '9', marks: 1, answer: <><F>k = 3</F> and <F>3 × 3 = 9</F>.</> }, { id: 's2c2', label: 'y at 5', accept: ['15'], target: '15', marks: 1, answer: <><F>3 × 5 = 15</F>.</> }, { id: 's2c3', label: 'y at 8', accept: ['24'], target: '24', marks: 1, answer: <><F>3 × 8 = 24</F>.</> }]],
            },
            questions: [
                {
                    prompt: <>What is the constant of proportionality <F>k</F> of this table?</>,
                    fields: [{ id: 's2q1', label: 'k', accept: ['3', 'three'], target: '3', marks: 1.5, answer: <>Divide a value by the one above it: <F>9/3 = 3</F>, so the constant is <F>3</F>.</> }],
                },
                {
                    prompt: <>Does the point <F>(7 ; 21)</F> lie on the line that represents this proportion?</>,
                    fields: [{ id: 's2q2', label: 'Answer', accept: ['yes', 'oui', 'it does'], marks: 1.5, answer: <><F>3 × 7 = 21</F>: the point satisfies <F>y = 3x</F>, so it lies on the line.</> }],
                },
                {
                    prompt: <>What is <F>y</F> when <F>x = 10</F>?</>,
                    fields: [{ id: 's2q3', label: 'y', accept: ['30'], target: '30', marks: 1, answer: <><F>3 × 10 = 30</F>.</> }],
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
                    prompt: <>A car drives at constant speed and covers <F>240</F> kilometres in <F>3</F> hours. How far does it go in <F>5</F> hours at the same speed?</>,
                    fields: [{ id: 's3q1', label: 'Distance', accept: ['400'], target: '400', marks: 2, answer: <>In one hour: <F>240/3 = 80</F> km, so in <F>5</F> hours: <F>80 × 5 = 400</F> km.</> }],
                },
                {
                    prompt: <>Petrol costs are proportional to the number of litres: <F>4</F> litres cost <F>8</F> dollars. How many litres can you buy with <F>30</F> dollars?</>,
                    fields: [{ id: 's3q2', label: 'Litres', accept: ['15'], target: '15', marks: 2, answer: <><F>k = 8/4 = 2</F> dollars per litre, and <F>x = 30/2 = 15</F> litres.</> }],
                },
                {
                    prompt: <>Explain: is the line through <F>(0 ; 2)</F> and <F>(1 ; 5)</F> the graph of a proportion? Write: yes or no.</>,
                    fields: [{ id: 's3q3', label: 'Answer', accept: ['no', 'non'], marks: 3, answer: <>No. The line cuts the y-axis at <F>2</F> and does not pass through the origin <F>O(0 ; 0)</F>: its equation is <F>y = 3x + 2</F>, not <F>y = kx</F>.</> }],
                },
            ],
        },
    ],
};

export const m4Exam = { ar, fr, en };
