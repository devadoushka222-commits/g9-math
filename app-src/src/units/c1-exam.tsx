import React from 'react';
import { F } from '../lesson';
import { Exam } from '../exam';

/* Chemistry unit 1, a school-style mini exam: three exercises, 20 marks, 30 minutes.
   Numbers are identical in the three languages; only the wording changes. */

const ar: Exam = {
    title: 'امتحان صغير — بنية الذرة',
    fact: 'كيمياء · الوحدة 1 · بنية الذرة',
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
                    prompt: <>ذرة الأكسجين عددها الذري <span className="app-end"><F>Z = 8</F>.</span> ما عدد البروتونات في نواتها؟</>,
                    fields: [{ id: 's1q1', label: 'البروتونات', accept: ['8'], target: '8', marks: 1.5, answer: <>8 بروتونات، لأن العدد الذري هو عدد البروتونات.</> }],
                },
                {
                    prompt: <>ولذرة الأكسجين نفسها عدد كتلي <span className="app-end"><F>A = 18</F>.</span> ما عدد النيوترونات فيها؟</>,
                    fields: [{ id: 's1q2', label: 'النيوترونات', accept: ['10'], target: '10', marks: 1.5, answer: <><F>A − Z = 18 − 8 = 10</F> نيوترونات.</> }],
                },
                {
                    prompt: <>شاردة الألومنيوم <F>Al³⁺</F> عددها الذري <span className="app-end"><F>Z = 13</F>.</span> ما عدد الإلكترونات فيها؟</>,
                    fields: [{ id: 's1q3', label: 'الإلكترونات', accept: ['10'], target: '10', marks: 1.5, answer: <>10 إلكترونات: <F>13 − 3 = 10</F>، لأن الشاردة الموجبة فقدت ثلاثة إلكترونات.</> }],
                },
                {
                    prompt: <>ذرتان للكربون عدداهما الكتليان <F>12</F> و <F>14</F> وعددهما الذري <span className="app-end"><F>6</F>.</span> هل هما نظيران للعنصر نفسه؟ (نعم / لا)</>,
                    fields: [{ id: 's1q4', label: 'الجواب', accept: ['نعم', 'نظيران', 'هما نظيران'], marks: 1.5, answer: <>نعم، هما نظيران: العدد الذري نفسه <F>6</F>، ويختلف عدد النيوترونات <F>6</F> و <span className="app-end"><F>8</F>.</span></> }],
                },
            ],
        },
        {
            n: 2,
            title: 'التمرين الثاني',
            marks: 7,
            lead: 'أكمل الخانات الفارغة في الجدول (علامة لكل خانة)، ثم أجب عن السؤال بعده.',
            table: {
                head: ['الرمز', 'Z', 'A', 'البروتونات', 'النيوترونات', 'الإلكترونات'],
                rows: [
                    ['Na', '11', '23', '11', { id: 's2r1n', label: 'نيوترونات Na', accept: ['12'], target: '12', marks: 1, answer: <>نيوترونات <F>Na</F>: <F>23 − 11 = 12</F>.</> }, { id: 's2r1e', label: 'إلكترونات Na', accept: ['11'], target: '11', marks: 1, answer: <>إلكترونات <F>Na</F>: <F>11</F>، لأن الذرة متعادلة.</> }],
                    ['Na⁺', '11', '23', '11', { id: 's2r2n', label: 'نيوترونات Na⁺', accept: ['12'], target: '12', marks: 1, answer: <>نيوترونات <F>Na⁺</F>: <F>12</F>، فالشاردة لا تتغير في النواة.</> }, { id: 's2r2e', label: 'إلكترونات Na⁺', accept: ['10'], target: '10', marks: 1, answer: <>إلكترونات <F>Na⁺</F>: <F>11 − 1 = 10</F>.</> }],
                    ['Cl⁻', '17', '35', '17', { id: 's2r3n', label: 'نيوترونات Cl⁻', accept: ['18'], target: '18', marks: 1, answer: <>نيوترونات <F>Cl⁻</F>: <F>35 − 17 = 18</F>.</> }, { id: 's2r3e', label: 'إلكترونات Cl⁻', accept: ['18'], target: '18', marks: 1, answer: <>إلكترونات <F>Cl⁻</F>: <F>17 + 1 = 18</F>.</> }],
                ],
            },
            questions: [
                {
                    prompt: <>أي الأنواع الثلاثة متعادل كهربائياً؟</>,
                    fields: [{ id: 's2q1', label: 'الجواب', accept: ['Na', 'na', 'الصوديوم', 'ذرة الصوديوم'], marks: 1, answer: <>الذرة <F>Na</F> وحدها متعادلة، لأن عدد إلكتروناتها يساوي عدد بروتوناتها؛ والشاردتان تختلفان في الإلكترونات.</> }],
                },
            ],
        },
        {
            n: 3,
            title: 'التمرين الثالث',
            marks: 7,
            lead: <>المغنيزيوم <F>Mg</F> عدده الذري <F>12</F>، وله ثلاثة نظائر عددها الكتلي <F>24</F> و <F>25</F> و <span className="app-end"><F>26</F>.</span></>,
            questions: [
                {
                    prompt: <>ما عدد النيوترونات في كل نظير؟ (اكتب الأعداد الثلاثة بالترتيب)</>,
                    fields: [
                        { id: 's3q1a', label: 'النظير 24', accept: ['12'], target: '12', marks: 1, answer: <>النظير <F>24</F>: <F>24 − 12 = 12</F> نيوتروناً.</> },
                        { id: 's3q1b', label: 'النظير 25', accept: ['13'], target: '13', marks: 1, answer: <>النظير <F>25</F>: <F>25 − 12 = 13</F> نيوتروناً.</> },
                        { id: 's3q1c', label: 'النظير 26', accept: ['14'], target: '14', marks: 1, answer: <>النظير <F>26</F>: <F>26 − 12 = 14</F> نيوتروناً.</> },
                    ],
                },
                {
                    prompt: <>ذرة مغنيزيوم فقدت إلكترونين. ما رمز الشاردة الناتجة، وكم إلكتروناً فيها؟</>,
                    fields: [
                        { id: 's3q2a', label: 'الرمز', accept: ['mg2+', 'mg²⁺', 'mg++'], marks: 1, answer: <>الرمز <F>Mg²⁺</F>.</> },
                        { id: 's3q2b', label: 'الإلكترونات', accept: ['10'], target: '10', marks: 1, answer: <>إلكتروناتها <F>12 − 2 = 10</F>.</> },
                    ],
                },
                {
                    prompt: <>برّر: هل تتغيّر طبيعة العنصر عندما يصبح شاردة؟</>,
                    fields: [{ id: 's3q3', label: 'الجواب', accept: ['لا', 'لا تتغير', 'no', 'non'], marks: 2, answer: <>لا. عدد البروتونات <F>Z</F> لا يتغيّر، وهو الذي يحدد العنصر؛ والشاردة تتغيّر في عدد الإلكترونات وحدها.</> }],
                },
            ],
        },
    ],
};

const fr: Exam = {
    title: 'Petit examen — Structure de l’atome',
    fact: 'Chimie · Unité 1 · Structure de l’atome',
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
                    prompt: <>L’atome d’oxygène a pour numéro atomique <span className="app-end"><F>Z = 8</F>.</span> Combien de protons contient son noyau ?</>,
                    fields: [{ id: 's1q1', label: 'Protons', accept: ['8'], target: '8', marks: 1.5, answer: <>8 protons, car le numéro atomique est le nombre de protons.</> }],
                },
                {
                    prompt: <>Ce même atome d’oxygène a pour nombre de masse <span className="app-end"><F>A = 18</F>.</span> Combien de neutrons contient-il ?</>,
                    fields: [{ id: 's1q2', label: 'Neutrons', accept: ['10'], target: '10', marks: 1.5, answer: <><F>A − Z = 18 − 8 = 10</F> neutrons.</> }],
                },
                {
                    prompt: <>L’ion aluminium <F>Al³⁺</F> a pour numéro atomique <span className="app-end"><F>Z = 13</F>.</span> Combien d’électrons contient-il ?</>,
                    fields: [{ id: 's1q3', label: 'Électrons', accept: ['10'], target: '10', marks: 1.5, answer: <>10 électrons : <F>13 − 3 = 10</F>, car un ion positif a perdu trois électrons.</> }],
                },
                {
                    prompt: <>Deux atomes de carbone ont pour nombres de masse <F>12</F> et <F>14</F> et pour numéro atomique <span className="app-end"><F>6</F>.</span> Sont-ils deux isotopes du même élément ? (oui / non)</>,
                    fields: [{ id: 's1q4', label: 'Réponse', accept: ['oui', 'isotopes', 'ce sont des isotopes'], marks: 1.5, answer: <>Oui, ce sont deux isotopes : même numéro atomique <F>6</F>, et un nombre de neutrons différent, <F>6</F> et <span className="app-end"><F>8</F>.</span></> }],
                },
            ],
        },
        {
            n: 2,
            title: 'Exercice 2',
            marks: 7,
            lead: 'Complétez les cases vides du tableau (1 point par case), puis répondez à la question.',
            table: {
                head: ['Symbole', 'Z', 'A', 'Protons', 'Neutrons', 'Électrons'],
                rows: [
                    ['Na', '11', '23', '11', { id: 's2r1n', label: 'Neutrons de Na', accept: ['12'], target: '12', marks: 1, answer: <>Neutrons de <F>Na</F> : <F>23 − 11 = 12</F>.</> }, { id: 's2r1e', label: 'Électrons de Na', accept: ['11'], target: '11', marks: 1, answer: <>Électrons de <F>Na</F> : <F>11</F>, car l’atome est neutre.</> }],
                    ['Na⁺', '11', '23', '11', { id: 's2r2n', label: 'Neutrons de Na⁺', accept: ['12'], target: '12', marks: 1, answer: <>Neutrons de <F>Na⁺</F> : <F>12</F>, le noyau ne change pas.</> }, { id: 's2r2e', label: 'Électrons de Na⁺', accept: ['10'], target: '10', marks: 1, answer: <>Électrons de <F>Na⁺</F> : <F>11 − 1 = 10</F>.</> }],
                    ['Cl⁻', '17', '35', '17', { id: 's2r3n', label: 'Neutrons de Cl⁻', accept: ['18'], target: '18', marks: 1, answer: <>Neutrons de <F>Cl⁻</F> : <F>35 − 17 = 18</F>.</> }, { id: 's2r3e', label: 'Électrons de Cl⁻', accept: ['18'], target: '18', marks: 1, answer: <>Électrons de <F>Cl⁻</F> : <F>17 + 1 = 18</F>.</> }],
                ],
            },
            questions: [
                {
                    prompt: <>Lequel des trois est électriquement neutre ?</>,
                    fields: [{ id: 's2q1', label: 'Réponse', accept: ['Na', 'na', 'sodium', 'atome de sodium'], marks: 1, answer: <>Seul l’atome <F>Na</F> est neutre, car son nombre d’électrons égale son nombre de protons ; les deux ions diffèrent par leurs électrons.</> }],
                },
            ],
        },
        {
            n: 3,
            title: 'Exercice 3',
            marks: 7,
            lead: <>Le magnésium <F>Mg</F> a pour numéro atomique <F>12</F> et trois isotopes de nombres de masse <F>24</F>, <F>25</F> et <span className="app-end"><F>26</F>.</span></>,
            questions: [
                {
                    prompt: <>Combien de neutrons dans chaque isotope ? (donnez les trois nombres dans l’ordre)</>,
                    fields: [
                        { id: 's3q1a', label: 'Isotope 24', accept: ['12'], target: '12', marks: 1, answer: <>Isotope <F>24</F> : <F>24 − 12 = 12</F> neutrons.</> },
                        { id: 's3q1b', label: 'Isotope 25', accept: ['13'], target: '13', marks: 1, answer: <>Isotope <F>25</F> : <F>25 − 12 = 13</F> neutrons.</> },
                        { id: 's3q1c', label: 'Isotope 26', accept: ['14'], target: '14', marks: 1, answer: <>Isotope <F>26</F> : <F>26 − 12 = 14</F> neutrons.</> },
                    ],
                },
                {
                    prompt: <>Un atome de magnésium perd deux électrons. Quel est le symbole de l’ion obtenu, et combien d’électrons contient-il ?</>,
                    fields: [
                        { id: 's3q2a', label: 'Symbole', accept: ['mg2+', 'mg²⁺', 'mg++'], marks: 1, answer: <>Le symbole <F>Mg²⁺</F>.</> },
                        { id: 's3q2b', label: 'Électrons', accept: ['10'], target: '10', marks: 1, answer: <><F>12 − 2 = 10</F> électrons.</> },
                    ],
                },
                {
                    prompt: <>Justifiez : la nature de l’élément change-t-elle quand il devient un ion ?</>,
                    fields: [{ id: 's3q3', label: 'Réponse', accept: ['non', 'no', 'elle ne change pas'], marks: 2, answer: <>Non. Le nombre de protons <F>Z</F> ne change pas et c’est lui qui définit l’élément ; seul le nombre d’électrons change.</> }],
                },
            ],
        },
    ],
};

const en: Exam = {
    title: 'Small exam — Structure of the atom',
    fact: 'Chemistry · Unit 1 · Structure of the atom',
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
                    prompt: <>An oxygen atom has atomic number <span className="app-end"><F>Z = 8</F>.</span> How many protons are in its nucleus?</>,
                    fields: [{ id: 's1q1', label: 'Protons', accept: ['8'], target: '8', marks: 1.5, answer: <>8 protons, because the atomic number is the number of protons.</> }],
                },
                {
                    prompt: <>The same oxygen atom has mass number <span className="app-end"><F>A = 18</F>.</span> How many neutrons does it have?</>,
                    fields: [{ id: 's1q2', label: 'Neutrons', accept: ['10'], target: '10', marks: 1.5, answer: <><F>A − Z = 18 − 8 = 10</F> neutrons.</> }],
                },
                {
                    prompt: <>The aluminium ion <F>Al³⁺</F> has atomic number <span className="app-end"><F>Z = 13</F>.</span> How many electrons does it have?</>,
                    fields: [{ id: 's1q3', label: 'Electrons', accept: ['10'], target: '10', marks: 1.5, answer: <>10 electrons: <F>13 − 3 = 10</F>, because a positive ion has lost three electrons.</> }],
                },
                {
                    prompt: <>Two carbon atoms have mass numbers <F>12</F> and <F>14</F> and atomic number <span className="app-end"><F>6</F>.</span> Are they two isotopes of the same element? (yes / no)</>,
                    fields: [{ id: 's1q4', label: 'Answer', accept: ['yes', 'isotopes', 'they are isotopes'], marks: 1.5, answer: <>Yes, they are isotopes: the same atomic number <F>6</F>, and a different number of neutrons, <F>6</F> and <span className="app-end"><F>8</F>.</span></> }],
                },
            ],
        },
        {
            n: 2,
            title: 'Exercise 2',
            marks: 7,
            lead: 'Fill in the empty cells of the table (1 mark each), then answer the question below it.',
            table: {
                head: ['Symbol', 'Z', 'A', 'Protons', 'Neutrons', 'Electrons'],
                rows: [
                    ['Na', '11', '23', '11', { id: 's2r1n', label: 'Neutrons in Na', accept: ['12'], target: '12', marks: 1, answer: <>Neutrons in <F>Na</F>: <F>23 − 11 = 12</F>.</> }, { id: 's2r1e', label: 'Electrons in Na', accept: ['11'], target: '11', marks: 1, answer: <>Electrons in <F>Na</F>: <F>11</F>, because the atom is neutral.</> }],
                    ['Na⁺', '11', '23', '11', { id: 's2r2n', label: 'Neutrons in Na⁺', accept: ['12'], target: '12', marks: 1, answer: <>Neutrons in <F>Na⁺</F>: <F>12</F>; the nucleus does not change.</> }, { id: 's2r2e', label: 'Electrons in Na⁺', accept: ['10'], target: '10', marks: 1, answer: <>Electrons in <F>Na⁺</F>: <F>11 − 1 = 10</F>.</> }],
                    ['Cl⁻', '17', '35', '17', { id: 's2r3n', label: 'Neutrons in Cl⁻', accept: ['18'], target: '18', marks: 1, answer: <>Neutrons in <F>Cl⁻</F>: <F>35 − 17 = 18</F>.</> }, { id: 's2r3e', label: 'Electrons in Cl⁻', accept: ['18'], target: '18', marks: 1, answer: <>Electrons in <F>Cl⁻</F>: <F>17 + 1 = 18</F>.</> }],
                ],
            },
            questions: [
                {
                    prompt: <>Which of the three is electrically neutral?</>,
                    fields: [{ id: 's2q1', label: 'Answer', accept: ['Na', 'na', 'sodium', 'the sodium atom'], marks: 1, answer: <>Only the <F>Na</F> atom is neutral, because its number of electrons equals its number of protons; the two ions differ in their electrons.</> }],
                },
            ],
        },
        {
            n: 3,
            title: 'Exercise 3',
            marks: 7,
            lead: <>Magnesium <F>Mg</F> has atomic number <F>12</F> and three isotopes with mass numbers <F>24</F>, <F>25</F> and <span className="app-end"><F>26</F>.</span></>,
            questions: [
                {
                    prompt: <>How many neutrons are in each isotope? (give the three numbers in order)</>,
                    fields: [
                        { id: 's3q1a', label: 'Isotope 24', accept: ['12'], target: '12', marks: 1, answer: <>Isotope <F>24</F>: <F>24 − 12 = 12</F> neutrons.</> },
                        { id: 's3q1b', label: 'Isotope 25', accept: ['13'], target: '13', marks: 1, answer: <>Isotope <F>25</F>: <F>25 − 12 = 13</F> neutrons.</> },
                        { id: 's3q1c', label: 'Isotope 26', accept: ['14'], target: '14', marks: 1, answer: <>Isotope <F>26</F>: <F>26 − 12 = 14</F> neutrons.</> },
                    ],
                },
                {
                    prompt: <>A magnesium atom loses two electrons. What is the symbol of the ion formed, and how many electrons does it have?</>,
                    fields: [
                        { id: 's3q2a', label: 'Symbol', accept: ['mg2+', 'mg²⁺', 'mg++'], marks: 1, answer: <>The symbol <F>Mg²⁺</F>.</> },
                        { id: 's3q2b', label: 'Electrons', accept: ['10'], target: '10', marks: 1, answer: <><F>12 − 2 = 10</F> electrons.</> },
                    ],
                },
                {
                    prompt: <>Explain: does the element itself change when it becomes an ion?</>,
                    fields: [{ id: 's3q3', label: 'Answer', accept: ['no', 'non', 'it does not change'], marks: 2, answer: <>No. The number of protons <F>Z</F> does not change, and that is what defines the element; only the number of electrons changes.</> }],
                },
            ],
        },
    ],
};

export const c1Exam = { ar, fr, en };
