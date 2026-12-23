import React from 'react';
import { F } from '../lesson';
import { Exam } from '../exam';

/* Physics unit 8, a school-style mini exam: three exercises, 20 marks, 30 minutes. */

const ar: Exam = {
    title: 'امتحان صغير — توازن جسم',
    fact: 'فيزياء · الفصل 8 · توازن جسم',
    duration: '30 دقيقة',
    total: 20,
    intro: 'ثلاثة تمارين كما في ورقة المدرسة، ولكل سؤال علامة. أجب عن كل الأسئلة ثم اضغط «صحّح الامتحان» لترى علامتك والإجابات النموذجية. لا توجد مساعدة ولا تصحيح فوري هنا.',
    sections: [
        {
            n: 1, title: 'التمرين الأول', marks: 6, lead: 'أجب عن الأسئلة الأربعة (1.5 علامة لكل سؤال).',
            questions: [
                { prompt: <>قوتان <F>30 N</F> و <F>20 N</F> على الحامل نفسه وجهتهما متعاكستان. ما شدة محصلتهما؟</>, fields: [{ id: 's1q1', label: 'المحصلة', accept: ['10'], target: '10', marks: 1.5, answer: <><F>30 − 20 = 10 N</F>، وجهتها جهة القوة الأكبر.</> }] },
                { prompt: <>قوتان <F>15 N</F> و <F>25 N</F> على الحامل نفسه وبنفس الجهة. ما شدة محصلتهما؟</>, fields: [{ id: 's1q2', label: 'المحصلة', accept: ['40'], target: '40', marks: 1.5, answer: <><F>15 + 25 = 40 N</F>.</> }] },
                { prompt: <>جسم وزنه <F>50 N</F> معلّق بخيط وهو ساكن. ما شدة شد الخيط؟</>, fields: [{ id: 's1q3', label: 'الشد', accept: ['50'], target: '50', marks: 1.5, answer: <><F>T = P = 50 N</F>، لأن الجسم في توازن.</> }] },
                { prompt: <>ما وزن جسم كتلته <F>3 kg</F> بالنيوتن، باعتماد <F>g = 9,8 N/kg</F>؟</>, fields: [{ id: 's1q4', label: 'الوزن', accept: ['29.4', '29,4'], target: '29.4', marks: 1.5, answer: <><F>3 × 9,8 = 29,4 N</F>.</> }] },
            ],
        },
        {
            n: 2, title: 'التمرين الثاني', marks: 7, lead: 'قوتان على الحامل نفسه. أكمل شدة المحصلة (علامة لكل خانة)، ثم أجب عن السؤالين.',
            table: {
                head: ['القوتان', 'الجهتان', 'المحصلة (N)'],
                rows: [
                    ['30 N و 20 N', 'متعاكستان', { id: 's2r1', label: 'محصلة 1', accept: ['10'], target: '10', marks: 1, answer: <><F>30 − 20 = 10 N</F>.</> }],
                    ['15 N و 25 N', 'نفس الجهة', { id: 's2r2', label: 'محصلة 2', accept: ['40'], target: '40', marks: 1, answer: <><F>15 + 25 = 40 N</F>.</> }],
                    ['12 N و 5 N', 'نفس الجهة', { id: 's2r3', label: 'محصلة 3', accept: ['17'], target: '17', marks: 1, answer: <><F>12 + 5 = 17 N</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>جسم تؤثر فيه قوتان <F>30 N</F> و <F>20 N</F> متعاكستان. هل يكون في توازن؟</>, fields: [{ id: 's2q1', label: 'الجواب', accept: ['لا', 'غير متوازن', 'no', 'non'], marks: 2, answer: <>لا، لأن المحصلة <F>10 N</F> غير معدومة، فالجسم يتسارع في جهة القوة الأكبر.</> }] },
                { prompt: <>جسم كتلته <F>5 kg</F>. ما وزنه بالنيوتن، باعتماد <F>g = 9,8 N/kg</F>؟</>, fields: [{ id: 's2q2', label: 'الوزن', accept: ['49'], target: '49', marks: 2, answer: <><F>P = m × g = 5 × 9,8 = 49 N</F>.</> }] },
            ],
        },
        {
            n: 3, title: 'التمرين الثالث', marks: 7, lead: 'أجب عن الأسئلة الثلاثة.',
            questions: [
                { prompt: <>قوتان <F>40 N</F> و <F>15 N</F> على الحامل نفسه وبنفس الجهة. ما شدة محصلتهما؟</>, fields: [{ id: 's3q1', label: 'المحصلة', accept: ['55'], target: '55', marks: 2, answer: <><F>40 + 15 = 55 N</F>.</> }] },
                { prompt: <>قوتان <F>10 N</F> و <F>15 N</F> على الحامل نفسه وبنفس الجهة، وقوة ثالثة <F>20 N</F> على الحامل نفسه في الجهة المعاكسة. ما شدة المحصلة؟</>, fields: [{ id: 's3q2', label: 'المحصلة', accept: ['5'], target: '5', marks: 2, answer: <><F>10 + 15 − 20 = 5 N</F>، وجهتها جهة القوتين الصغيرتين.</> }] },
                { prompt: <>قوتان متعاكستان على الحامل نفسه ومتساويتان في الشدة. ما شدة محصلتهما؟</>, fields: [{ id: 's3q3', label: 'المحصلة', accept: ['0', 'صفر', 'معدومة'], target: '0', marks: 3, answer: <>صفر: القوتان متوازنتان، فالجسم يبقى ساكناً أو في حركة مستقيمة منتظمة.</> }] },
            ],
        },
    ],
};

const fr: Exam = {
    title: 'Petit examen — Équilibre d’un corps',
    fact: 'Physique · Chapitre 8 · Équilibre d’un corps',
    duration: '30 minutes',
    total: 20,
    intro: 'Trois exercices comme sur une copie de classe, avec des points par question. Répondez à tout, puis appuyez sur « Corriger l’examen » pour voir votre note et le corrigé. Ici, pas d’indice et pas de correction au fur et à mesure.',
    sections: [
        {
            n: 1, title: 'Exercice 1', marks: 6, lead: 'Répondez aux quatre questions (1,5 point par question).',
            questions: [
                { prompt: <>Deux forces de <F>30 N</F> et <F>20 N</F> sur le même support, de sens opposés. Quelle est la valeur de leur résultante ?</>, fields: [{ id: 's1q1', label: 'Résultante', accept: ['10'], target: '10', marks: 1.5, answer: <><F>30 − 20 = 10 N</F>, du côté de la plus grande force.</> }] },
                { prompt: <>Deux forces de <F>15 N</F> et <F>25 N</F> sur le même support et de même sens. Quelle est leur résultante ?</>, fields: [{ id: 's1q2', label: 'Résultante', accept: ['40'], target: '40', marks: 1.5, answer: <><F>15 + 25 = 40 N</F>.</> }] },
                { prompt: <>Un corps de poids <F>50 N</F> est suspendu à un fil et immobile. Quelle est la tension du fil ?</>, fields: [{ id: 's1q3', label: 'Tension', accept: ['50'], target: '50', marks: 1.5, answer: <><F>T = P = 50 N</F>, le corps est en équilibre.</> }] },
                { prompt: <>Quel est le poids d’un corps de masse <F>3 kg</F> (g = 9,8 N/kg) ?</>, fields: [{ id: 's1q4', label: 'Poids', accept: ['29.4', '29,4'], target: '29.4', marks: 1.5, answer: <><F>3 × 9,8 = 29,4 N</F>.</> }] },
            ],
        },
        {
            n: 2, title: 'Exercice 2', marks: 7, lead: 'Deux forces sur le même support. Complétez la résultante (1 point par case), puis répondez aux deux questions.',
            table: {
                head: ['Forces', 'Sens', 'Résultante (N)'],
                rows: [
                    ['30 N et 20 N', 'opposés', { id: 's2r1', label: 'résultante 1', accept: ['10'], target: '10', marks: 1, answer: <><F>30 − 20 = 10 N</F>.</> }],
                    ['15 N et 25 N', 'même sens', { id: 's2r2', label: 'résultante 2', accept: ['40'], target: '40', marks: 1, answer: <><F>15 + 25 = 40 N</F>.</> }],
                    ['12 N et 5 N', 'même sens', { id: 's2r3', label: 'résultante 3', accept: ['17'], target: '17', marks: 1, answer: <><F>12 + 5 = 17 N</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>Un corps soumis à <F>30 N</F> et <F>20 N</F> opposées est-il en équilibre ?</>, fields: [{ id: 's2q1', label: 'Réponse', accept: ['non', 'no', 'pas en equilibre'], marks: 2, answer: <>Non : la résultante <F>10 N</F> n’est pas nulle, le corps accélère du côté de la plus grande force.</> }] },
                { prompt: <>Un corps de masse <F>5 kg</F>. Quel est son poids en newtons, avec <F>g = 9,8 N/kg</F> ?</>, fields: [{ id: 's2q2', label: 'Poids', accept: ['49'], target: '49', marks: 2, answer: <><F>P = m × g = 5 × 9,8 = 49 N</F>.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercice 3', marks: 7, lead: 'Répondez aux trois questions.',
            questions: [
                { prompt: <>Deux forces de <F>40 N</F> et <F>15 N</F> de même sens sur le même support. Quelle est leur résultante ?</>, fields: [{ id: 's3q1', label: 'Résultante', accept: ['55'], target: '55', marks: 2, answer: <><F>40 + 15 = 55 N</F>.</> }] },
                { prompt: <>Deux forces de <F>10 N</F> et <F>15 N</F> sur le même support et dans le même sens, une troisième de <F>20 N</F> sur le même support en sens contraire. Quelle est l’intensité de la résultante ?</>, fields: [{ id: 's3q2', label: 'Résultante', accept: ['5'], target: '5', marks: 2, answer: <><F>10 + 15 − 20 = 5 N</F>, dans le sens des deux premières.</> }] },
                { prompt: <>Deux forces opposées de même valeur sur le même support. Quelle est leur résultante ?</>, fields: [{ id: 's3q3', label: 'Résultante', accept: ['0', 'zero', 'nulle'], target: '0', marks: 3, answer: <>Nulle : elles se compensent, le corps reste immobile ou en mouvement rectiligne uniforme.</> }] },
            ],
        },
    ],
};

const en: Exam = {
    title: 'Small exam — Equilibrium of a body',
    fact: 'Physics · Chapter 8 · Equilibrium of a body',
    duration: '30 minutes',
    total: 20,
    intro: 'Three exercises the way a school paper sets them, with marks on every question. Answer everything, then press “Mark the exam” to see your score and the model answers. There are no hints and no checking as you go here.',
    sections: [
        {
            n: 1, title: 'Exercise 1', marks: 6, lead: 'Answer the four questions (1.5 marks each).',
            questions: [
                { prompt: <>Two forces <F>30 N</F> and <F>20 N</F> on the same line, opposite directions. What is their resultant?</>, fields: [{ id: 's1q1', label: 'Resultant', accept: ['10'], target: '10', marks: 1.5, answer: <><F>30 − 20 = 10 N</F>, towards the larger force.</> }] },
                { prompt: <>Two forces <F>15 N</F> and <F>25 N</F> on the same line, same direction. What is their resultant?</>, fields: [{ id: 's1q2', label: 'Resultant', accept: ['40'], target: '40', marks: 1.5, answer: <><F>15 + 25 = 40 N</F>.</> }] },
                { prompt: <>A body of weight <F>50 N</F> hangs from a thread and is at rest. What is the tension?</>, fields: [{ id: 's1q3', label: 'Tension', accept: ['50'], target: '50', marks: 1.5, answer: <><F>T = P = 50 N</F>, the body is in equilibrium.</> }] },
                { prompt: <>What is the weight of a body of mass <F>3 kg</F> (g = 9.8 N/kg)?</>, fields: [{ id: 's1q4', label: 'Weight', accept: ['29.4', '29,4'], target: '29.4', marks: 1.5, answer: <><F>3 × 9.8 = 29.4 N</F>.</> }] },
            ],
        },
        {
            n: 2, title: 'Exercise 2', marks: 7, lead: 'Two forces on the same line. Complete the resultant (1 mark per cell), then answer the two questions.',
            table: {
                head: ['Forces', 'Directions', 'Resultant (N)'],
                rows: [
                    ['30 N and 20 N', 'opposite', { id: 's2r1', label: 'resultant 1', accept: ['10'], target: '10', marks: 1, answer: <><F>30 − 20 = 10 N</F>.</> }],
                    ['15 N and 25 N', 'same', { id: 's2r2', label: 'resultant 2', accept: ['40'], target: '40', marks: 1, answer: <><F>15 + 25 = 40 N</F>.</> }],
                    ['12 N and 5 N', 'same', { id: 's2r3', label: 'resultant 3', accept: ['17'], target: '17', marks: 1, answer: <><F>12 + 5 = 17 N</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>A body under <F>30 N</F> and <F>20 N</F> in opposite directions: is it in equilibrium?</>, fields: [{ id: 's2q1', label: 'Answer', accept: ['no', 'non', 'not in equilibrium'], marks: 2, answer: <>No: the resultant <F>10 N</F> is not zero, so the body accelerates towards the larger force.</> }] },
                { prompt: <>A body of mass <F>5 kg</F>. What is its weight in newtons, taking <F>g = 9.8 N/kg</F>?</>, fields: [{ id: 's2q2', label: 'Weight', accept: ['49'], target: '49', marks: 2, answer: <><F>P = m × g = 5 × 9,8 = 49 N</F>.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercise 3', marks: 7, lead: 'Answer the three questions.',
            questions: [
                { prompt: <>Two forces <F>40 N</F> and <F>15 N</F> in the same direction. What is their resultant?</>, fields: [{ id: 's3q1', label: 'Resultant', accept: ['55'], target: '55', marks: 2, answer: <><F>40 + 15 = 55 N</F>.</> }] },
                { prompt: <>Two forces of <F>10 N</F> and <F>15 N</F> on the same line in one direction, and a third of <F>20 N</F> on the same line the other way. What is the resultant?</>, fields: [{ id: 's3q2', label: 'Resultant', accept: ['5'], target: '5', marks: 2, answer: <><F>10 + 15 − 20 = 5 N</F>, in the direction of the first two.</> }] },
                { prompt: <>Two equal forces in opposite directions on the same line. What is their resultant?</>, fields: [{ id: 's3q3', label: 'Resultant', accept: ['0', 'zero', 'nil'], target: '0', marks: 3, answer: <>Zero: they cancel, so the body stays at rest or moves in a straight line at constant speed.</> }] },
            ],
        },
    ],
};

export const p8Exam = { ar, fr, en };
