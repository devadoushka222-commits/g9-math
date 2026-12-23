import React from 'react';
import { F } from '../lesson';
import { Exam } from '../exam';

/* Physics unit 7, a school-style mini exam: three exercises, 20 marks, 30 minutes. */

const ar: Exam = {
    title: 'امتحان صغير — الأفعال الميكانيكية',
    fact: 'فيزياء · الفصل 7 · الأفعال الميكانيكية',
    duration: '30 دقيقة',
    total: 20,
    intro: 'ثلاثة تمارين كما في ورقة المدرسة، ولكل سؤال علامة. أجب عن كل الأسئلة ثم اضغط «صحّح الامتحان» لترى علامتك والإجابات النموذجية. لا توجد مساعدة ولا تصحيح فوري هنا.',
    sections: [
        {
            n: 1, title: 'التمرين الأول', marks: 6, lead: 'اعتمد <F>g = 9,8 N/kg</F>. أجب عن الأسئلة الأربعة (1.5 علامة لكل سؤال).',
            questions: [
                { prompt: <>ما وزن جسم كتلته <F>5 kg</F> بالنيوتن؟</>, fields: [{ id: 's1q1', label: 'الوزن', accept: ['49'], target: '49', marks: 1.5, answer: <><F>P = 5 × 9,8 = 49 N</F>.</> }] },
                { prompt: <>جسم وزنه <F>19,6 N</F>. ما كتلته بالكيلوغرام؟</>, fields: [{ id: 's1q2', label: 'الكتلة', accept: ['2'], target: '2', marks: 1.5, answer: <><F>m = 19,6/9,8 = 2 kg</F>.</> }] },
                { prompt: <>ما وحدة قياس شدة القوة؟</>, fields: [{ id: 's1q3', label: 'الوحدة', accept: ['نيوتن', 'النيوتن', 'newton', 'n'], marks: 1.5, answer: <>النيوتن، ورمزه <F>N</F>.</> }] },
                { prompt: <>ما اسم الجهاز الذي يقيس شدة القوة؟</>, fields: [{ id: 's1q4', label: 'الجهاز', accept: ['دينامومتر', 'الدينامومتر', 'dynamometer'], marks: 1.5, answer: <>الدينامومتر، وهو نابض مدرّج.</> }] },
            ],
        },
        {
            n: 2, title: 'التمرين الثاني', marks: 7, lead: 'أكمل الوزن في الجدول (علامة لكل خانة)، ثم أجب عن السؤالين.',
            table: {
                head: ['الكتلة m (kg)', 'الوزن P (N)'],
                rows: [
                    ['1', { id: 's2r1', label: 'وزن 1', accept: ['9.8', '9,8'], target: '9.8', marks: 1, answer: <><F>1 × 9,8 = 9,8 N</F>.</> }],
                    ['2', { id: 's2r2', label: 'وزن 2', accept: ['19.6', '19,6'], target: '19.6', marks: 1, answer: <><F>2 × 9,8 = 19,6 N</F>.</> }],
                    ['5', { id: 's2r3', label: 'وزن 5', accept: ['49'], target: '49', marks: 1, answer: <><F>5 × 9,8 = 49 N</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>ما وزن جسم كتلته <F>500 g</F> بالنيوتن؟</>, fields: [{ id: 's2q1', label: 'الوزن', accept: ['4.9', '4,9'], target: '4.9', marks: 2, answer: <><F>m = 0,5 kg</F> و <F>P = 0,5 × 9,8 = 4,9 N</F>.</> }] },
                { prompt: <>جسم وزنه <F>98 N</F>. ما كتلته بالكيلوغرام؟</>, fields: [{ id: 's2q2', label: 'الكتلة', accept: ['10'], target: '10', marks: 2, answer: <><F>98/9,8 = 10 kg</F>.</> }] },
            ],
        },
        {
            n: 3, title: 'التمرين الثالث', marks: 7, lead: 'أجب عن الأسئلة الثلاثة.',
            questions: [
                { prompt: <>ما وزن جسم كتلته <F>100 g</F> بالنيوتن؟</>, fields: [{ id: 's3q1', label: 'الوزن', accept: ['0.98', '0,98'], target: '0.98', marks: 2, answer: <><F>0,1 × 9,8 = 0,98 N</F>.</> }] },
                { prompt: <>جسم كتلته <F>2 kg</F> ساكن على طاولة أفقية. ما شدة رد فعل الطاولة بالنيوتن؟</>, fields: [{ id: 's3q2', label: 'رد الفعل', accept: ['19.6', '19,6'], target: '19.6', marks: 2, answer: <>رد الفعل يساوي الوزن <F>2 × 9,8 = 19,6 N</F>، لأنه يوازنه.</> }] },
                { prompt: <>كم عنصراً يُحدَّد بها شعاع القوة؟ اكتب العدد.</>, fields: [{ id: 's3q3', label: 'العدد', accept: ['4', 'اربعة', 'أربعة', '٤'], target: '4', marks: 3, answer: <>أربعة: نقطة التأثير، والحامل، والجهة، والشدة.</> }] },
            ],
        },
    ],
};

const fr: Exam = {
    title: 'Petit examen — Les actions mécaniques',
    fact: 'Physique · Chapitre 7 · Les actions mécaniques',
    duration: '30 minutes',
    total: 20,
    intro: 'Trois exercices comme sur une copie de classe, avec des points par question. Répondez à tout, puis appuyez sur « Corriger l’examen » pour voir votre note et le corrigé. Ici, pas d’indice et pas de correction au fur et à mesure.',
    sections: [
        {
            n: 1, title: 'Exercice 1', marks: 6, lead: 'On prend <F>g = 9,8 N/kg</F>. Répondez aux quatre questions (1,5 point par question).',
            questions: [
                { prompt: <>Quel est le poids d’un corps de masse <F>5 kg</F> ?</>, fields: [{ id: 's1q1', label: 'Poids', accept: ['49'], target: '49', marks: 1.5, answer: <><F>P = 5 × 9,8 = 49 N</F>.</> }] },
                { prompt: <>Un corps pèse <F>19,6 N</F>. Quelle est sa masse ?</>, fields: [{ id: 's1q2', label: 'Masse', accept: ['2'], target: '2', marks: 1.5, answer: <><F>m = 19,6/9,8 = 2 kg</F>.</> }] },
                { prompt: <>Quelle est l’unité de la valeur d’une force ?</>, fields: [{ id: 's1q3', label: 'Unité', accept: ['newton', 'newtons', 'n'], marks: 1.5, answer: <>Le newton, de symbole <F>N</F>.</> }] },
                { prompt: <>Quel appareil mesure la valeur d’une force ?</>, fields: [{ id: 's1q4', label: 'Appareil', accept: ['dynamometre', 'dynamometer'], marks: 1.5, answer: <>Le dynamomètre, un ressort gradué.</> }] },
            ],
        },
        {
            n: 2, title: 'Exercice 2', marks: 7, lead: 'Complétez le poids dans le tableau (1 point par case), puis répondez aux deux questions.',
            table: {
                head: ['Masse m (kg)', 'Poids P (N)'],
                rows: [
                    ['1', { id: 's2r1', label: 'poids 1', accept: ['9.8', '9,8'], target: '9.8', marks: 1, answer: <><F>1 × 9,8 = 9,8 N</F>.</> }],
                    ['2', { id: 's2r2', label: 'poids 2', accept: ['19.6', '19,6'], target: '19.6', marks: 1, answer: <><F>2 × 9,8 = 19,6 N</F>.</> }],
                    ['5', { id: 's2r3', label: 'poids 5', accept: ['49'], target: '49', marks: 1, answer: <><F>5 × 9,8 = 49 N</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>Quel est le poids d’un corps de masse <F>500 g</F> ?</>, fields: [{ id: 's2q1', label: 'Poids', accept: ['4.9', '4,9'], target: '4.9', marks: 2, answer: <><F>m = 0,5 kg</F> et <F>P = 0,5 × 9,8 = 4,9 N</F>.</> }] },
                { prompt: <>Un corps pèse <F>98 N</F>. Quelle est sa masse ?</>, fields: [{ id: 's2q2', label: 'Masse', accept: ['10'], target: '10', marks: 2, answer: <><F>98/9,8 = 10 kg</F>.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercice 3', marks: 7, lead: 'Répondez aux trois questions.',
            questions: [
                { prompt: <>Quel est le poids d’un corps de masse <F>100 g</F> ?</>, fields: [{ id: 's3q1', label: 'Poids', accept: ['0.98', '0,98'], target: '0.98', marks: 2, answer: <><F>0,1 × 9,8 = 0,98 N</F>.</> }] },
                { prompt: <>Un corps de <F>2 kg</F> est posé sur une table horizontale. Quelle est la valeur de la réaction de la table ?</>, fields: [{ id: 's3q2', label: 'Réaction', accept: ['19.6', '19,6'], target: '19.6', marks: 2, answer: <>La réaction équilibre le poids : <F>2 × 9,8 = 19,6 N</F>.</> }] },
                { prompt: <>Combien d’éléments définissent le vecteur force ? Donnez le nombre.</>, fields: [{ id: 's3q3', label: 'Nombre', accept: ['4', 'quatre'], target: '4', marks: 3, answer: <>Quatre : point d’application, support, sens et valeur.</> }] },
            ],
        },
    ],
};

const en: Exam = {
    title: 'Small exam — Mechanical actions',
    fact: 'Physics · Chapter 7 · Mechanical actions',
    duration: '30 minutes',
    total: 20,
    intro: 'Three exercises the way a school paper sets them, with marks on every question. Answer everything, then press “Mark the exam” to see your score and the model answers. There are no hints and no checking as you go here.',
    sections: [
        {
            n: 1, title: 'Exercise 1', marks: 6, lead: 'Take <F>g = 9.8 N/kg</F>. Answer the four questions (1.5 marks each).',
            questions: [
                { prompt: <>What is the weight of a body of mass <F>5 kg</F>?</>, fields: [{ id: 's1q1', label: 'Weight', accept: ['49'], target: '49', marks: 1.5, answer: <><F>P = 5 × 9.8 = 49 N</F>.</> }] },
                { prompt: <>A body weighs <F>19.6 N</F>. What is its mass?</>, fields: [{ id: 's1q2', label: 'Mass', accept: ['2'], target: '2', marks: 1.5, answer: <><F>m = 19.6/9.8 = 2 kg</F>.</> }] },
                { prompt: <>What is the unit of the magnitude of a force?</>, fields: [{ id: 's1q3', label: 'Unit', accept: ['newton', 'newtons', 'n'], marks: 1.5, answer: <>The newton, symbol <F>N</F>.</> }] },
                { prompt: <>Which instrument measures the magnitude of a force?</>, fields: [{ id: 's1q4', label: 'Instrument', accept: ['dynamometer', 'newtonmeter', 'spring balance'], marks: 1.5, answer: <>The dynamometer, a graduated spring.</> }] },
            ],
        },
        {
            n: 2, title: 'Exercise 2', marks: 7, lead: 'Complete the weight column (1 mark per cell), then answer the two questions.',
            table: {
                head: ['Mass m (kg)', 'Weight P (N)'],
                rows: [
                    ['1', { id: 's2r1', label: 'weight 1', accept: ['9.8', '9,8'], target: '9.8', marks: 1, answer: <><F>1 × 9.8 = 9.8 N</F>.</> }],
                    ['2', { id: 's2r2', label: 'weight 2', accept: ['19.6', '19,6'], target: '19.6', marks: 1, answer: <><F>2 × 9.8 = 19.6 N</F>.</> }],
                    ['5', { id: 's2r3', label: 'weight 5', accept: ['49'], target: '49', marks: 1, answer: <><F>5 × 9.8 = 49 N</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>What is the weight of a body of mass <F>500 g</F>?</>, fields: [{ id: 's2q1', label: 'Weight', accept: ['4.9', '4,9'], target: '4.9', marks: 2, answer: <><F>m = 0.5 kg</F> and <F>P = 0.5 × 9.8 = 4.9 N</F>.</> }] },
                { prompt: <>A body weighs <F>98 N</F>. What is its mass?</>, fields: [{ id: 's2q2', label: 'Mass', accept: ['10'], target: '10', marks: 2, answer: <><F>98/9.8 = 10 kg</F>.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercise 3', marks: 7, lead: 'Answer the three questions.',
            questions: [
                { prompt: <>What is the weight of a body of mass <F>100 g</F>?</>, fields: [{ id: 's3q1', label: 'Weight', accept: ['0.98', '0,98'], target: '0.98', marks: 2, answer: <><F>0.1 × 9.8 = 0.98 N</F>.</> }] },
                { prompt: <>A <F>2 kg</F> body rests on a horizontal table. What is the magnitude of the table’s reaction?</>, fields: [{ id: 's3q2', label: 'Reaction', accept: ['19.6', '19,6'], target: '19.6', marks: 2, answer: <>The reaction balances the weight: <F>2 × 9.8 = 19.6 N</F>.</> }] },
                { prompt: <>How many elements define a force vector? Give the number.</>, fields: [{ id: 's3q3', label: 'Number', accept: ['4', 'four'], target: '4', marks: 3, answer: <>Four: point of application, line of action, direction and magnitude.</> }] },
            ],
        },
    ],
};

export const p7Exam = { ar, fr, en };
