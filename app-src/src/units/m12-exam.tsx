import React from 'react';
import { F } from '../lesson';
import { Exam } from '../exam';

/* Mathematics unit 12, a school-style mini exam: three exercises, 20 marks, 30 minutes. */

const ar: Exam = {
    title: 'امتحان صغير — المثلثات المتشابهة',
    fact: 'رياضيات · الوحدة 12 · المثلثات المتشابهة',
    duration: '30 دقيقة',
    total: 20,
    intro: 'ثلاثة تمارين كما في ورقة المدرسة، ولكل سؤال علامة. أجب عن كل الأسئلة ثم اضغط «صحّح الامتحان» لترى علامتك والإجابات النموذجية. لا توجد مساعدة ولا تصحيح فوري هنا.',
    sections: [
        {
            n: 1, title: 'التمرين الأول', marks: 6, lead: 'أجب عن الأسئلة الأربعة (1.5 علامة لكل سؤال).',
            questions: [
                { prompt: <>مثلثان متشابهان ونسبة التشابه <F>2/3</F>. ضلع في الأول طوله <F>12</F>. ما طول نظيره في الثاني؟</>, fields: [{ id: 's1q1', label: 'الطول', accept: ['8'], target: '8', marks: 1.5, answer: <><F>12 × 2/3 = 8</F>.</> }] },
                { prompt: <>نسبة التشابه <F>3</F> ومحيط الأول <F>10</F>. ما محيط الثاني؟</>, fields: [{ id: 's1q2', label: 'المحيط', accept: ['30'], target: '30', marks: 1.5, answer: <><F>10 × 3 = 30</F>، لأن نسبة المحيطين تساوي نسبة التشابه.</> }] },
                { prompt: <>نسبة التشابه <F>2</F>. ما نسبة مساحتي المثلثين؟</>, fields: [{ id: 's1q3', label: 'نسبة المساحتين', accept: ['4'], target: '4', marks: 1.5, answer: <><F>k² = 2² = 4</F>.</> }] },
                { prompt: <>في المثلث <F>ABC</F>: <F>M</F> على <F>[AB]</F> و <F>N</F> على <F>[AC]</F> و <F>(MN) ∥ (BC)</F>. <F>AM = 3</F> و <F>AB = 9</F> و <F>AN = 2</F>. ما <F>AC</F>؟</>, fields: [{ id: 's1q4', label: 'AC', accept: ['6'], target: '6', marks: 1.5, answer: <><F>3/9 = 2/AC</F> إذن <F>AC = 6</F>.</> }] },
            ],
        },
        {
            n: 2, title: 'التمرين الثاني', marks: 7, lead: 'أكمل الطول المناظر في المثلث الثاني (علامة لكل خانة)، ثم أجب عن السؤالين.',
            table: {
                head: ['نسبة التشابه k', 'الطول في الأول', 'الطول المناظر في الثاني'],
                rows: [
                    ['2', '5', { id: 's2r1', label: 'صف 1', accept: ['10'], target: '10', marks: 1, answer: <><F>5 × 2 = 10</F>.</> }],
                    ['1/2', '12', { id: 's2r2', label: 'صف 2', accept: ['6'], target: '6', marks: 1, answer: <><F>12 × 1/2 = 6</F>.</> }],
                    ['3', '4', { id: 's2r3', label: 'صف 3', accept: ['12'], target: '12', marks: 1, answer: <><F>4 × 3 = 12</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>إذا كانت نسبة التشابه <F>2</F>، فما نسبة المساحتين؟</>, fields: [{ id: 's2q1', label: 'نسبة المساحتين', accept: ['4'], target: '4', marks: 2, answer: <><F>k² = 4</F>.</> }] },
                { prompt: <>مثلث أضلاعه <F>3</F> و <F>4</F> و <F>5</F>، ومثلث مشابه له نسبة تشابهه <F>2</F>. ما محيط الثاني؟</>, fields: [{ id: 's2q2', label: 'المحيط', accept: ['24'], target: '24', marks: 2, answer: <>محيط الأول <F>12</F>، ومحيط الثاني <F>12 × 2 = 24</F>.</> }] },
            ],
        },
        {
            n: 3, title: 'التمرين الثالث', marks: 7, lead: 'أجب عن الأسئلة الثلاثة.',
            questions: [
                { prompt: <>مساحة الأول <F>9</F> ومساحة الثاني <F>36</F>. ما نسبة التشابه من الأول إلى الثاني؟</>, fields: [{ id: 's3q1', label: 'نسبة التشابه', accept: ['0.5', '0,5', '1/2'], target: '0.5', marks: 2, answer: <><F>k² = 9/36 = 1/4</F> إذن <F>k = 1/2</F>.</> }] },
                { prompt: <>محيط الأول <F>15</F> ونسبة التشابه <F>1/2</F>. ما محيط الثاني؟</>, fields: [{ id: 's3q2', label: 'المحيط', accept: ['7.5', '7,5'], target: '7.5', marks: 2, answer: <><F>15 × 1/2 = 7,5</F>.</> }] },
                { prompt: <>مثلث زاويتاه <F>40°</F> و <F>60°</F>، ومثلث آخر زاويتاه <F>40°</F> و <F>60°</F>. ما قياس الزاوية الثالثة، وهل المثلثان متشابهان؟ (اكتب القياس)</>, fields: [{ id: 's3q3', label: 'الزاوية', accept: ['80', '80°'], target: '80', marks: 3, answer: <><F>180 − 40 − 60 = 80°</F>، والزوايا الثلاث متساوية فالمثلثان متشابهان.</> }] },
            ],
        },
    ],
};

const fr: Exam = {
    title: 'Petit examen — Triangles semblables',
    fact: 'Mathématiques · Unité 12 · Triangles semblables',
    duration: '30 minutes',
    total: 20,
    intro: 'Trois exercices comme sur une copie de classe, avec des points par question. Répondez à tout, puis appuyez sur « Corriger l’examen » pour voir votre note et le corrigé. Ici, pas d’indice et pas de correction au fur et à mesure.',
    sections: [
        {
            n: 1, title: 'Exercice 1', marks: 6, lead: 'Répondez aux quatre questions (1,5 point par question).',
            questions: [
                { prompt: <>Deux triangles semblables de rapport <F>2/3</F>. Un côté du premier mesure <F>12</F>. Combien mesure son homologue ?</>, fields: [{ id: 's1q1', label: 'Longueur', accept: ['8'], target: '8', marks: 1.5, answer: <><F>12 × 2/3 = 8</F>.</> }] },
                { prompt: <>Rapport <F>3</F> et périmètre du premier <F>10</F>. Quel est le périmètre du second ?</>, fields: [{ id: 's1q2', label: 'Périmètre', accept: ['30'], target: '30', marks: 1.5, answer: <><F>10 × 3 = 30</F>, le rapport des périmètres est <F>k</F>.</> }] },
                { prompt: <>Rapport de similitude <F>2</F>. Quel est le rapport des aires ?</>, fields: [{ id: 's1q3', label: 'Rapport des aires', accept: ['4'], target: '4', marks: 1.5, answer: <><F>k² = 2² = 4</F>.</> }] },
                { prompt: <>Dans <F>ABC</F> : <F>M</F> sur <F>[AB]</F>, <F>N</F> sur <F>[AC]</F>, <F>(MN) ∥ (BC)</F>. <F>AM = 3</F>, <F>AB = 9</F>, <F>AN = 2</F>. Combien vaut <F>AC</F> ?</>, fields: [{ id: 's1q4', label: 'AC', accept: ['6'], target: '6', marks: 1.5, answer: <><F>3/9 = 2/AC</F>, donc <F>AC = 6</F>.</> }] },
            ],
        },
        {
            n: 2, title: 'Exercice 2', marks: 7, lead: 'Complétez la longueur homologue du second triangle (1 point par case), puis répondez aux deux questions.',
            table: {
                head: ['Rapport k', 'Longueur 1er', 'Longueur 2e'],
                rows: [
                    ['2', '5', { id: 's2r1', label: 'ligne 1', accept: ['10'], target: '10', marks: 1, answer: <><F>5 × 2 = 10</F>.</> }],
                    ['1/2', '12', { id: 's2r2', label: 'ligne 2', accept: ['6'], target: '6', marks: 1, answer: <><F>12 × 1/2 = 6</F>.</> }],
                    ['3', '4', { id: 's2r3', label: 'ligne 3', accept: ['12'], target: '12', marks: 1, answer: <><F>4 × 3 = 12</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>Si le rapport de similitude est <F>2</F>, quel est le rapport des aires ?</>, fields: [{ id: 's2q1', label: 'Rapport des aires', accept: ['4'], target: '4', marks: 2, answer: <><F>k² = 4</F>.</> }] },
                { prompt: <>Un triangle de côtés <F>3</F>, <F>4</F>, <F>5</F> et un triangle semblable de rapport <F>2</F>. Quel est le périmètre du second ?</>, fields: [{ id: 's2q2', label: 'Périmètre', accept: ['24'], target: '24', marks: 2, answer: <>Le périmètre du premier est <F>12</F>, celui du second <F>12 × 2 = 24</F>.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercice 3', marks: 7, lead: 'Répondez aux trois questions.',
            questions: [
                { prompt: <>Aire du premier <F>9</F>, aire du second <F>36</F>. Quel est le rapport de similitude du premier au second ?</>, fields: [{ id: 's3q1', label: 'Rapport', accept: ['0.5', '0,5', '1/2'], target: '0.5', marks: 2, answer: <><F>k² = 9/36 = 1/4</F>, donc <F>k = 1/2</F>.</> }] },
                { prompt: <>Périmètre du premier <F>15</F>, rapport <F>1/2</F>. Quel est le périmètre du second ?</>, fields: [{ id: 's3q2', label: 'Périmètre', accept: ['7.5', '7,5'], target: '7.5', marks: 2, answer: <><F>15 × 1/2 = 7,5</F>.</> }] },
                { prompt: <>Un triangle a deux angles de <F>40°</F> et <F>60°</F>, un autre aussi. Combien mesure le troisième angle, et les deux triangles sont-ils semblables ?</>, fields: [{ id: 's3q3', label: 'Angle', accept: ['80', '80°'], target: '80', marks: 3, answer: <><F>180 − 40 − 60 = 80°</F> : les trois angles sont égaux, les triangles sont semblables.</> }] },
            ],
        },
    ],
};

const en: Exam = {
    title: 'Small exam — Similar triangles',
    fact: 'Mathematics · Unit 12 · Similar triangles',
    duration: '30 minutes',
    total: 20,
    intro: 'Three exercises the way a school paper sets them, with marks on every question. Answer everything, then press “Mark the exam” to see your score and the model answers. There are no hints and no checking as you go here.',
    sections: [
        {
            n: 1, title: 'Exercise 1', marks: 6, lead: 'Answer the four questions (1.5 marks each).',
            questions: [
                { prompt: <>Two similar triangles with ratio <F>2/3</F>. A side of the first is <F>12</F>. How long is its match?</>, fields: [{ id: 's1q1', label: 'Length', accept: ['8'], target: '8', marks: 1.5, answer: <><F>12 × 2/3 = 8</F>.</> }] },
                { prompt: <>Ratio <F>3</F> and perimeter of the first <F>10</F>. What is the perimeter of the second?</>, fields: [{ id: 's1q2', label: 'Perimeter', accept: ['30'], target: '30', marks: 1.5, answer: <><F>10 × 3 = 30</F>, the perimeter ratio is <F>k</F>.</> }] },
                { prompt: <>Ratio of similarity <F>2</F>. What is the ratio of the areas?</>, fields: [{ id: 's1q3', label: 'Area ratio', accept: ['4'], target: '4', marks: 1.5, answer: <><F>k² = 2² = 4</F>.</> }] },
                { prompt: <>In <F>ABC</F>: <F>M</F> on <F>[AB]</F>, <F>N</F> on <F>[AC]</F>, <F>(MN) ∥ (BC)</F>. <F>AM = 3</F>, <F>AB = 9</F>, <F>AN = 2</F>. What is <F>AC</F>?</>, fields: [{ id: 's1q4', label: 'AC', accept: ['6'], target: '6', marks: 1.5, answer: <><F>3/9 = 2/AC</F>, so <F>AC = 6</F>.</> }] },
            ],
        },
        {
            n: 2, title: 'Exercise 2', marks: 7, lead: 'Complete the matching length in the second triangle (1 mark per cell), then answer the two questions.',
            table: {
                head: ['Ratio k', 'Length in 1st', 'Length in 2nd'],
                rows: [
                    ['2', '5', { id: 's2r1', label: 'row 1', accept: ['10'], target: '10', marks: 1, answer: <><F>5 × 2 = 10</F>.</> }],
                    ['1/2', '12', { id: 's2r2', label: 'row 2', accept: ['6'], target: '6', marks: 1, answer: <><F>12 × 1/2 = 6</F>.</> }],
                    ['3', '4', { id: 's2r3', label: 'row 3', accept: ['12'], target: '12', marks: 1, answer: <><F>4 × 3 = 12</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>If the ratio of similarity is <F>2</F>, what is the ratio of the areas?</>, fields: [{ id: 's2q1', label: 'Area ratio', accept: ['4'], target: '4', marks: 2, answer: <><F>k² = 4</F>.</> }] },
                { prompt: <>A triangle with sides <F>3</F>, <F>4</F>, <F>5</F> and a similar one with ratio <F>2</F>. What is the perimeter of the second?</>, fields: [{ id: 's2q2', label: 'Perimeter', accept: ['24'], target: '24', marks: 2, answer: <>The first perimeter is <F>12</F>, the second <F>12 × 2 = 24</F>.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercise 3', marks: 7, lead: 'Answer the three questions.',
            questions: [
                { prompt: <>Area of the first <F>9</F>, of the second <F>36</F>. What is the ratio of similarity from the first to the second?</>, fields: [{ id: 's3q1', label: 'Ratio', accept: ['0.5', '0,5', '1/2'], target: '0.5', marks: 2, answer: <><F>k² = 9/36 = 1/4</F>, so <F>k = 1/2</F>.</> }] },
                { prompt: <>Perimeter of the first <F>15</F>, ratio <F>1/2</F>. What is the perimeter of the second?</>, fields: [{ id: 's3q2', label: 'Perimeter', accept: ['7.5', '7,5'], target: '7.5', marks: 2, answer: <><F>15 × 1/2 = 7.5</F>.</> }] },
                { prompt: <>One triangle has angles <F>40°</F> and <F>60°</F>, another too. How big is the third angle, and are the two triangles similar?</>, fields: [{ id: 's3q3', label: 'Angle', accept: ['80', '80°'], target: '80', marks: 3, answer: <><F>180 − 40 − 60 = 80°</F>: the three angles match, so the triangles are similar.</> }] },
            ],
        },
    ],
};

export const m12Exam = { ar, fr, en };
