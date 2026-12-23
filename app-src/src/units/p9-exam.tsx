import React from 'react';
import { F } from '../lesson';
import { Exam } from '../exam';

/* Physics unit 9, a school-style mini exam: three exercises, 20 marks, 30 minutes. */

const ar: Exam = {
    title: 'امتحان صغير — دفع أرخميدس',
    fact: 'فيزياء · الفصل 9 · دفع أرخميدس',
    duration: '30 دقيقة',
    total: 20,
    intro: 'ثلاثة تمارين كما في ورقة المدرسة، ولكل سؤال علامة. أجب عن كل الأسئلة ثم اضغط «صحّح الامتحان» لترى علامتك والإجابات النموذجية. لا توجد مساعدة ولا تصحيح فوري هنا.',
    sections: [
        {
            n: 1, title: 'التمرين الأول', marks: 6, lead: 'اعتمد <F>g = 9,8 N/kg</F> وكثافة الماء <F>1000 kg/m³</F>. أجب عن الأسئلة الأربعة (1.5 علامة لكل سؤال).',
            questions: [
                { prompt: <>جسم حجمه <F>0,003 m³</F> مغمور كلياً في الماء. ما دفع أرخميدس عليه بالنيوتن؟</>, fields: [{ id: 's1q1', label: 'الدفع', accept: ['29.4', '29,4'], target: '29.4', marks: 1.5, answer: <><F>F = 1000 × 0,003 × 9,8 = 29,4 N</F>.</> }] },
                { prompt: <>جسم وزنه <F>20 N</F> ودفع أرخميدس عليه <F>29,4 N</F>. هل يطفو أم يغرق؟</>, fields: [{ id: 's1q2', label: 'الجواب', accept: ['يطفو', 'طفو', 'flotte'], marks: 1.5, answer: <>يطفو، لأن الدفع أكبر من الوزن فيصعد إلى السطح.</> }] },
                { prompt: <>جسم وزنه <F>12 N</F> ودفع أرخميدس عليه <F>4,5 N</F>. ما وزنه الظاهري داخل السائل؟</>, fields: [{ id: 's1q3', label: 'الوزن الظاهري', accept: ['7.5', '7,5'], target: '7.5', marks: 1.5, answer: <><F>P′ = 12 − 4,5 = 7,5 N</F>.</> }] },
                { prompt: <>هل يعتمد دفع أرخميدس على حجم الجزء المغمور أم على عمق الجسم؟</>, fields: [{ id: 's1q4', label: 'الجواب', accept: ['حجم الجزء المغمور', 'الحجم المغمور', 'حجم الجسم المغمور'], marks: 1.5, answer: <>على حجم الجزء المغمور وكثافة السائل، لا على العمق.</> }] },
            ],
        },
        {
            n: 2, title: 'التمرين الثاني', marks: 7, lead: 'أجسام مغمورة كلياً في الماء. أكمل الدفع (علامة لكل خانة)، ثم أجب عن السؤالين.',
            table: {
                head: ['الحجم (m³)', 'دفع أرخميدس (N)'],
                rows: [
                    ['0,001', { id: 's2r1', label: 'دفع 1', accept: ['9.8', '9,8'], target: '9.8', marks: 1, answer: <><F>1000 × 0,001 × 9,8 = 9,8 N</F>.</> }],
                    ['0,002', { id: 's2r2', label: 'دفع 2', accept: ['19.6', '19,6'], target: '19.6', marks: 1, answer: <><F>1000 × 0,002 × 9,8 = 19,6 N</F>.</> }],
                    ['0,003', { id: 's2r3', label: 'دفع 3', accept: ['29.4', '29,4'], target: '29.4', marks: 1, answer: <><F>1000 × 0,003 × 9,8 = 29,4 N</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>مكعب حجمه <F>0,001 m³</F> مغمور كلياً في سائل كثافته <F>800 kg/m³</F>. ما دفع أرخميدس عليه؟</>, fields: [{ id: 's2q1', label: 'الدفع', accept: ['7.84', '7,84'], target: '7.84', marks: 2, answer: <><F>800 × 0,001 × 9,8 = 7,84 N</F>.</> }] },
                { prompt: <>جسم وزنه <F>25 N</F> ودفعه في الماء <F>10 N</F>. هل يطفو أم يغرق؟</>, fields: [{ id: 's2q2', label: 'الجواب', accept: ['يغرق', 'غرق', 'sink'], marks: 2, answer: <>يغرق، لأن الوزن <F>25 N</F> أكبر من الدفع <F>10 N</F>.</> }] },
            ],
        },
        {
            n: 3, title: 'التمرين الثالث', marks: 7, lead: 'أجب عن الأسئلة الثلاثة.',
            questions: [
                { prompt: <>جسم حجمه <F>0,005 m³</F> مغمور كلياً في الماء. ما دفع أرخميدس عليه بالنيوتن؟</>, fields: [{ id: 's3q1', label: 'الدفع', accept: ['49'], target: '49', marks: 2, answer: <><F>1000 × 0,005 × 9,8 = 49 N</F>.</> }] },
                { prompt: <>جسم وزنه <F>30 N</F> ودفع أرخميدس عليه <F>12 N</F>. ما وزنه الظاهري؟</>, fields: [{ id: 's3q2', label: 'الوزن الظاهري', accept: ['18'], target: '18', marks: 2, answer: <><F>30 − 12 = 18 N</F>.</> }] },
                { prompt: <>لماذا تطفو سفينة حديدية ثقيلة على الماء؟</>, fields: [{ id: 's3q3', label: 'السبب', accept: ['حجمها المغمور كبير', 'الدفع يساوي الوزن', 'شكلها مجوف', 'كثافتها اقل'], marks: 3, answer: <>لأن حجمها المغمور كبير، فدفع أرخميدس يساوي وزنها ولو كان الحديد أثقل من الماء.</> }] },
            ],
        },
    ],
};

const fr: Exam = {
    title: 'Petit examen — Poussée d’Archimède',
    fact: 'Physique · Chapitre 9 · Poussée d’Archimède',
    duration: '30 minutes',
    total: 20,
    intro: 'Trois exercices comme sur une copie de classe, avec des points par question. Répondez à tout, puis appuyez sur « Corriger l’examen » pour voir votre note et le corrigé. Ici, pas d’indice et pas de correction au fur et à mesure.',
    sections: [
        {
            n: 1, title: 'Exercice 1', marks: 6, lead: 'On prend <F>g = 9,8 N/kg</F> et la masse volumique de l’eau <F>1000 kg/m³</F>. Répondez aux quatre questions (1,5 point par question).',
            questions: [
                { prompt: <>Un corps de volume <F>0,003 m³</F> est totalement immergé dans l’eau. Quelle est la poussée d’Archimède ?</>, fields: [{ id: 's1q1', label: 'Poussée', accept: ['29.4', '29,4'], target: '29.4', marks: 1.5, answer: <><F>F = 1000 × 0,003 × 9,8 = 29,4 N</F>.</> }] },
                { prompt: <>Un corps pèse <F>20 N</F> et subit <F>29,4 N</F>. Flotte-t-il ou coule-t-il ?</>, fields: [{ id: 's1q2', label: 'Réponse', accept: ['flotte', 'il flotte'], marks: 1.5, answer: <>Il flotte : la poussée dépasse le poids, il remonte à la surface.</> }] },
                { prompt: <>Un corps pèse <F>12 N</F> et subit <F>4,5 N</F>. Quel est son poids apparent ?</>, fields: [{ id: 's1q3', label: 'Poids apparent', accept: ['7.5', '7,5'], target: '7.5', marks: 1.5, answer: <><F>P′ = 12 − 4,5 = 7,5 N</F>.</> }] },
                { prompt: <>La poussée d’Archimède dépend-elle du volume immergé ou de la profondeur ?</>, fields: [{ id: 's1q4', label: 'Réponse', accept: ['volume immerge', 'le volume immerge', 'volume'], marks: 1.5, answer: <>Du volume immergé et de la masse volumique du liquide, pas de la profondeur.</> }] },
            ],
        },
        {
            n: 2, title: 'Exercice 2', marks: 7, lead: 'Des corps sont totalement immergés dans l’eau. Complétez la poussée (1 point par case), puis répondez aux deux questions.',
            table: {
                head: ['Volume (m³)', 'Poussée (N)'],
                rows: [
                    ['0,001', { id: 's2r1', label: 'poussée 1', accept: ['9.8', '9,8'], target: '9.8', marks: 1, answer: <><F>1000 × 0,001 × 9,8 = 9,8 N</F>.</> }],
                    ['0,002', { id: 's2r2', label: 'poussée 2', accept: ['19.6', '19,6'], target: '19.6', marks: 1, answer: <><F>1000 × 0,002 × 9,8 = 19,6 N</F>.</> }],
                    ['0,003', { id: 's2r3', label: 'poussée 3', accept: ['29.4', '29,4'], target: '29.4', marks: 1, answer: <><F>1000 × 0,003 × 9,8 = 29,4 N</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>Un cube de <F>0,001 m³</F> est immergé dans un liquide de <F>800 kg/m³</F>. Quelle est la poussée ?</>, fields: [{ id: 's2q1', label: 'Poussée', accept: ['7.84', '7,84'], target: '7.84', marks: 2, answer: <><F>800 × 0,001 × 9,8 = 7,84 N</F>.</> }] },
                { prompt: <>Un corps pèse <F>25 N</F> et subit <F>10 N</F> dans l’eau. Flotte-t-il ou coule-t-il ?</>, fields: [{ id: 's2q2', label: 'Réponse', accept: ['coule', 'il coule'], marks: 2, answer: <>Il coule : le poids <F>25 N</F> dépasse la poussée <F>10 N</F>.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercice 3', marks: 7, lead: 'Répondez aux trois questions.',
            questions: [
                { prompt: <>Un corps de <F>0,005 m³</F> totalement immergé dans l’eau. Quelle est la poussée ?</>, fields: [{ id: 's3q1', label: 'Poussée', accept: ['49'], target: '49', marks: 2, answer: <><F>1000 × 0,005 × 9,8 = 49 N</F>.</> }] },
                { prompt: <>Un corps pèse <F>30 N</F> et subit <F>12 N</F>. Quel est son poids apparent ?</>, fields: [{ id: 's3q2', label: 'Poids apparent', accept: ['18'], target: '18', marks: 2, answer: <><F>30 − 12 = 18 N</F>.</> }] },
                { prompt: <>Pourquoi un navire en acier flotte-t-il sur l’eau ?</>, fields: [{ id: 's3q3', label: 'Raison', accept: ['volume immerge', 'la poussee egale le poids', 'poussee egale au poids', 'il est creux'], marks: 3, answer: <>Parce que son volume immergé est grand : la poussée d’Archimède égale son poids, même si l’acier est plus dense que l’eau.</> }] },
            ],
        },
    ],
};

const en: Exam = {
    title: 'Small exam — Archimedes’ upthrust',
    fact: 'Physics · Chapter 9 · Archimedes’ upthrust',
    duration: '30 minutes',
    total: 20,
    intro: 'Three exercises the way a school paper sets them, with marks on every question. Answer everything, then press “Mark the exam” to see your score and the model answers. There are no hints and no checking as you go here.',
    sections: [
        {
            n: 1, title: 'Exercise 1', marks: 6, lead: 'Take <F>g = 9.8 N/kg</F> and water density <F>1000 kg/m³</F>. Answer the four questions (1.5 marks each).',
            questions: [
                { prompt: <>A body of volume <F>0.003 m³</F> is fully immersed in water. What is the upthrust on it?</>, fields: [{ id: 's1q1', label: 'Upthrust', accept: ['29.4', '29,4'], target: '29.4', marks: 1.5, answer: <><F>F = 1000 × 0.003 × 9.8 = 29.4 N</F>.</> }] },
                { prompt: <>A body weighs <F>20 N</F> and the upthrust is <F>29.4 N</F>. Does it float or sink?</>, fields: [{ id: 's1q2', label: 'Answer', accept: ['float', 'it floats', 'floats'], marks: 1.5, answer: <>It floats: the upthrust is larger than the weight, so it rises to the surface.</> }] },
                { prompt: <>A body weighs <F>12 N</F> and the upthrust is <F>4.5 N</F>. What is its apparent weight in the liquid?</>, fields: [{ id: 's1q3', label: 'Apparent weight', accept: ['7.5', '7,5'], target: '7.5', marks: 1.5, answer: <><F>P′ = 12 − 4.5 = 7.5 N</F>.</> }] },
                { prompt: <>Does the upthrust depend on the immersed volume or on the depth?</>, fields: [{ id: 's1q4', label: 'Answer', accept: ['immersed volume', 'volume', 'volume immersed'], marks: 1.5, answer: <>On the immersed volume and the liquid density, not on the depth.</> }] },
            ],
        },
        {
            n: 2, title: 'Exercise 2', marks: 7, lead: 'Bodies fully immersed in water. Complete the upthrust (1 mark per cell), then answer the two questions.',
            table: {
                head: ['Volume (m³)', 'Upthrust (N)'],
                rows: [
                    ['0.001', { id: 's2r1', label: 'upthrust 1', accept: ['9.8', '9,8'], target: '9.8', marks: 1, answer: <><F>1000 × 0.001 × 9.8 = 9.8 N</F>.</> }],
                    ['0.002', { id: 's2r2', label: 'upthrust 2', accept: ['19.6', '19,6'], target: '19.6', marks: 1, answer: <><F>1000 × 0.002 × 9.8 = 19.6 N</F>.</> }],
                    ['0.003', { id: 's2r3', label: 'upthrust 3', accept: ['29.4', '29,4'], target: '29.4', marks: 1, answer: <><F>1000 × 0.003 × 9.8 = 29.4 N</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>A cube of <F>0.001 m³</F> is immersed in a liquid of <F>800 kg/m³</F>. What is the upthrust?</>, fields: [{ id: 's2q1', label: 'Upthrust', accept: ['7.84', '7,84'], target: '7.84', marks: 2, answer: <><F>800 × 0.001 × 9.8 = 7.84 N</F>.</> }] },
                { prompt: <>A body weighs <F>25 N</F> and the upthrust is <F>10 N</F>. Does it float or sink?</>, fields: [{ id: 's2q2', label: 'Answer', accept: ['sink', 'it sinks', 'sinks'], marks: 2, answer: <>It sinks: the weight <F>25 N</F> is greater than the upthrust <F>10 N</F>.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercise 3', marks: 7, lead: 'Answer the three questions.',
            questions: [
                { prompt: <>A body of <F>0.005 m³</F> fully immersed in water. What is the upthrust?</>, fields: [{ id: 's3q1', label: 'Upthrust', accept: ['49'], target: '49', marks: 2, answer: <><F>1000 × 0.005 × 9.8 = 49 N</F>.</> }] },
                { prompt: <>A body weighs <F>30 N</F> and the upthrust is <F>12 N</F>. What is its apparent weight?</>, fields: [{ id: 's3q2', label: 'Apparent weight', accept: ['18'], target: '18', marks: 2, answer: <><F>30 − 12 = 18 N</F>.</> }] },
                { prompt: <>Why does a heavy steel ship float on water?</>, fields: [{ id: 's3q3', label: 'Reason', accept: ['large immersed volume', 'upthrust equals the weight', 'it is hollow'], marks: 3, answer: <>Because its immersed volume is large: the upthrust equals its weight, even though steel is denser than water.</> }] },
            ],
        },
    ],
};

export const p9Exam = { ar, fr, en };
