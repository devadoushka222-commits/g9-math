import React from 'react';
import { F } from '../lesson';
import { Exam } from '../exam';

/* Physics unit 1, a school-style mini exam: three exercises, 20 marks, 30 minutes. */

const ar: Exam = {
    title: 'امتحان صغير — التوتر المستمر',
    fact: 'فيزياء · الفصل 1 · التوتر المستمر',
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
                    prompt: <>بطاريتان <F>1,5 V</F> على التسلسل. ما التوتر بين طرفي المجموعة بالفولط؟</>,
                    fields: [{ id: 's1q1', label: 'التوتر', accept: ['3'], target: '3', marks: 1.5, answer: <><F>U = 1,5 + 1,5 = 3 V</F>.</> }],
                },
                {
                    prompt: <>مجموعة توترها <F>12 V</F> وعنصران على التسلسل، توتر الأول <F>5 V</F>. ما توتر الثاني؟</>,
                    fields: [{ id: 's1q2', label: 'التوتر', accept: ['7'], target: '7', marks: 1.5, answer: <><F>12 = 5 + U2</F> إذن <F>U2 = 7 V</F>.</> }],
                },
                {
                    prompt: <>ما وحدة قياس التوتر الكهربائي؟</>,
                    fields: [{ id: 's1q3', label: 'الوحدة', accept: ['فولط', 'الفولط', 'فولت', 'volt', 'v'], marks: 1.5, answer: <>الفولط، ورمزه <F>V</F>.</> }],
                },
                {
                    prompt: <>كيف يُركّب الفولط متر لقياس توتر عنصر: على التسلسل أم على التوازي؟</>,
                    fields: [{ id: 's1q4', label: 'التركيب', accept: ['التوازي', 'على التوازي', 'متوازي', 'بالتوازي'], marks: 1.5, answer: <>على التوازي مع العنصر، وطرفه الموجب نحو القطب الموجب.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'التمرين الثاني',
            marks: 7,
            lead: 'بطاريات <F>1,5 V</F> موصولة على التسلسل. أكمل التوتر الكلي (علامة لكل خانة)، ثم أجب عن السؤالين.',
            table: {
                head: ['عدد البطاريات', 'التوتر الكلي (V)'],
                rows: [
                    ['1', { id: 's2r1', label: 'بطارية واحدة', accept: ['1.5', '1,5'], target: '1.5', marks: 1, answer: <><F>1,5 V</F>.</> }],
                    ['2', { id: 's2r2', label: 'بطاريتان', accept: ['3'], target: '3', marks: 1, answer: <><F>1,5 + 1,5 = 3 V</F>.</> }],
                    ['3', { id: 's2r3', label: 'ثلاث بطاريات', accept: ['4.5', '4,5'], target: '4.5', marks: 1, answer: <><F>1,5 + 1,5 + 1,5 = 4,5 V</F>.</> }],
                    ['4', { id: 's2r4', label: 'أربع بطاريات', accept: ['6'], target: '6', marks: 1, answer: <><F>4 × 1,5 = 6 V</F>.</> }],
                ],
            },
            questions: [
                {
                    prompt: <>ما التوتر الكلي لست بطاريات <F>1,5 V</F> على التسلسل؟</>,
                    fields: [{ id: 's2q1', label: 'التوتر', accept: ['9'], target: '9', marks: 1.5, answer: <><F>6 × 1,5 = 9 V</F>.</> }],
                },
                {
                    prompt: <>عنصران على التسلسل توتراهما <F>4 V</F> و <F>5 V</F>. ما التوتر بين طرفي المجموعة؟</>,
                    fields: [{ id: 's2q2', label: 'التوتر', accept: ['9'], target: '9', marks: 1.5, answer: <><F>4 + 5 = 9 V</F>.</> }],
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
                    prompt: <>مجموعة من عنصرين على التسلسل توترها <F>12 V</F>، وتوتر الأول <F>5 V</F>. ما توتر الثاني؟</>,
                    fields: [{ id: 's3q1', label: 'التوتر', accept: ['7'], target: '7', marks: 2, answer: <><F>12 − 5 = 7 V</F>.</> }],
                },
                {
                    prompt: <>ثلاث بطاريات <F>1,5 V</F> على التسلسل. ما التوتر الكلي؟</>,
                    fields: [{ id: 's3q2', label: 'التوتر', accept: ['4.5', '4,5'], target: '4.5', marks: 2, answer: <><F>1,5 + 1,5 + 1,5 = 4,5 V</F>.</> }],
                },
                {
                    prompt: <>عنصران على التسلسل توتراهما <F>2,5 V</F> و <F>3,5 V</F>. ما التوتر بين طرفي المجموعة؟</>,
                    fields: [{ id: 's3q3', label: 'التوتر', accept: ['6'], target: '6', marks: 3, answer: <><F>2,5 + 3,5 = 6 V</F>.</> }],
                },
            ],
        },
    ],
};

const fr: Exam = {
    title: 'Petit examen — Tension continue',
    fact: 'Physique · Chapitre 1 · Tension continue',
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
                    prompt: <>Deux piles de <F>1,5 V</F> en série. Quelle est la tension aux bornes du groupe ?</>,
                    fields: [{ id: 's1q1', label: 'Tension', accept: ['3'], target: '3', marks: 1.5, answer: <><F>U = 1,5 + 1,5 = 3 V</F>.</> }],
                },
                {
                    prompt: <>Un groupe de tension <F>12 V</F> alimente deux dipôles en série, le premier sous <F>5 V</F>. Quelle est la tension du second ?</>,
                    fields: [{ id: 's1q2', label: 'Tension', accept: ['7'], target: '7', marks: 1.5, answer: <><F>12 = 5 + U2</F>, donc <F>U2 = 7 V</F>.</> }],
                },
                {
                    prompt: <>Quelle est l’unité de la tension électrique ?</>,
                    fields: [{ id: 's1q3', label: 'Unité', accept: ['volt', 'volts', 'v', 'فولط'], marks: 1.5, answer: <>Le volt, de symbole <F>V</F>.</> }],
                },
                {
                    prompt: <>Comment branche-t-on le voltmètre pour mesurer la tension d’un dipôle : en série ou en dérivation ?</>,
                    fields: [{ id: 's1q4', label: 'Branchement', accept: ['en derivation', 'derivation', 'parallèle', 'parallele'], marks: 1.5, answer: <>En dérivation (en parallèle) avec le dipôle, sa borne + vers le pôle +.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'Exercice 2',
            marks: 7,
            lead: 'Des piles de <F>1,5 V</F> sont montées en série. Complétez la tension totale (1 point par case), puis répondez aux deux questions.',
            table: {
                head: ['Nombre de piles', 'Tension totale (V)'],
                rows: [
                    ['1', { id: 's2r1', label: 'une pile', accept: ['1.5', '1,5'], target: '1.5', marks: 1, answer: <><F>1,5 V</F>.</> }],
                    ['2', { id: 's2r2', label: 'deux piles', accept: ['3'], target: '3', marks: 1, answer: <><F>1,5 + 1,5 = 3 V</F>.</> }],
                    ['3', { id: 's2r3', label: 'trois piles', accept: ['4.5', '4,5'], target: '4.5', marks: 1, answer: <><F>1,5 + 1,5 + 1,5 = 4,5 V</F>.</> }],
                    ['4', { id: 's2r4', label: 'quatre piles', accept: ['6'], target: '6', marks: 1, answer: <><F>4 × 1,5 = 6 V</F>.</> }],
                ],
            },
            questions: [
                {
                    prompt: <>Quelle est la tension totale de six piles de <F>1,5 V</F> en série ?</>,
                    fields: [{ id: 's2q1', label: 'Tension', accept: ['9'], target: '9', marks: 1.5, answer: <><F>6 × 1,5 = 9 V</F>.</> }],
                },
                {
                    prompt: <>Deux dipôles en série sous <F>4 V</F> et <F>5 V</F>. Quelle est la tension aux bornes du groupe ?</>,
                    fields: [{ id: 's2q2', label: 'Tension', accept: ['9'], target: '9', marks: 1.5, answer: <><F>4 + 5 = 9 V</F>.</> }],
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
                    prompt: <>Un groupe de deux dipôles en série a une tension de <F>12 V</F>, le premier est sous <F>5 V</F>. Quelle est la tension du second ?</>,
                    fields: [{ id: 's3q1', label: 'Tension', accept: ['7'], target: '7', marks: 2, answer: <><F>12 − 5 = 7 V</F>.</> }],
                },
                {
                    prompt: <>Trois piles de <F>1,5 V</F> en série. Quelle est la tension totale ?</>,
                    fields: [{ id: 's3q2', label: 'Tension', accept: ['4.5', '4,5'], target: '4.5', marks: 2, answer: <><F>1,5 + 1,5 + 1,5 = 4,5 V</F>.</> }],
                },
                {
                    prompt: <>Deux dipôles en série sous <F>2,5 V</F> et <F>3,5 V</F>. Quelle est la tension aux bornes du groupe ?</>,
                    fields: [{ id: 's3q3', label: 'Tension', accept: ['6'], target: '6', marks: 3, answer: <><F>2,5 + 3,5 = 6 V</F>.</> }],
                },
            ],
        },
    ],
};

const en: Exam = {
    title: 'Small exam — Direct voltage',
    fact: 'Physics · Chapter 1 · Direct voltage',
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
                    prompt: <>Two <F>1.5 V</F> batteries in series. What is the voltage across the pair?</>,
                    fields: [{ id: 's1q1', label: 'Voltage', accept: ['3'], target: '3', marks: 1.5, answer: <><F>U = 1.5 + 1.5 = 3 V</F>.</> }],
                },
                {
                    prompt: <>A <F>12 V</F> supply feeds two components in series, the first under <F>5 V</F>. What is the voltage across the second?</>,
                    fields: [{ id: 's1q2', label: 'Voltage', accept: ['7'], target: '7', marks: 1.5, answer: <><F>12 = 5 + U2</F>, so <F>U2 = 7 V</F>.</> }],
                },
                {
                    prompt: <>What is the unit of voltage?</>,
                    fields: [{ id: 's1q3', label: 'Unit', accept: ['volt', 'volts', 'v'], marks: 1.5, answer: <>The volt, symbol <F>V</F>.</> }],
                },
                {
                    prompt: <>How is the voltmeter connected to measure the voltage across a component: in series or in parallel?</>,
                    fields: [{ id: 's1q4', label: 'Connection', accept: ['parallel', 'in parallel', 'across'], marks: 1.5, answer: <>In parallel with the component, its + terminal towards the + pole.</> }],
                },
            ],
        },
        {
            n: 2,
            title: 'Exercise 2',
            marks: 7,
            lead: <><F>1.5 V</F> batteries are connected in series. Complete the total voltage (1 mark per cell), then answer the two questions.</>,
            table: {
                head: ['Batteries', 'Total voltage (V)'],
                rows: [
                    ['1', { id: 's2r1', label: 'one', accept: ['1.5', '1,5'], target: '1.5', marks: 1, answer: <><F>1.5 V</F>.</> }],
                    ['2', { id: 's2r2', label: 'two', accept: ['3'], target: '3', marks: 1, answer: <><F>1.5 + 1.5 = 3 V</F>.</> }],
                    ['3', { id: 's2r3', label: 'three', accept: ['4.5', '4,5'], target: '4.5', marks: 1, answer: <><F>1.5 + 1.5 + 1.5 = 4.5 V</F>.</> }],
                    ['4', { id: 's2r4', label: 'four', accept: ['6'], target: '6', marks: 1, answer: <><F>4 × 1.5 = 6 V</F>.</> }],
                ],
            },
            questions: [
                {
                    prompt: <>What is the total voltage of six <F>1.5 V</F> batteries in series?</>,
                    fields: [{ id: 's2q1', label: 'Voltage', accept: ['9'], target: '9', marks: 1.5, answer: <><F>6 × 1.5 = 9 V</F>.</> }],
                },
                {
                    prompt: <>Two components in series under <F>4 V</F> and <F>5 V</F>. What is the voltage across the pair?</>,
                    fields: [{ id: 's2q2', label: 'Voltage', accept: ['9'], target: '9', marks: 1.5, answer: <><F>4 + 5 = 9 V</F>.</> }],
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
                    prompt: <>Two components in series across <F>12 V</F>, the first under <F>5 V</F>. What is the voltage across the second?</>,
                    fields: [{ id: 's3q1', label: 'Voltage', accept: ['7'], target: '7', marks: 2, answer: <><F>12 − 5 = 7 V</F>.</> }],
                },
                {
                    prompt: <>Three <F>1.5 V</F> batteries in series. What is the total voltage?</>,
                    fields: [{ id: 's3q2', label: 'Voltage', accept: ['4.5', '4,5'], target: '4.5', marks: 2, answer: <><F>1.5 + 1.5 + 1.5 = 4.5 V</F>.</> }],
                },
                {
                    prompt: <>Two components in series under <F>2.5 V</F> and <F>3.5 V</F>. What is the voltage across the pair?</>,
                    fields: [{ id: 's3q3', label: 'Voltage', accept: ['6'], target: '6', marks: 3, answer: <><F>2.5 + 3.5 = 6 V</F>.</> }],
                },
            ],
        },
    ],
};

export const p1Exam = { ar, fr, en };
