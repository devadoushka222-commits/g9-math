import React from 'react';
import { F } from '../lesson';
import { Exam } from '../exam';

/* Physics unit 5, a school-style mini exam: three exercises, 20 marks, 30 minutes. */

const ar: Exam = {
    title: 'امتحان صغير — القدرة والطاقة الكهربائية',
    fact: 'فيزياء · الفصل 5 · القدرة والطاقة الكهربائية',
    duration: '30 دقيقة',
    total: 20,
    intro: 'ثلاثة تمارين كما في ورقة المدرسة، ولكل سؤال علامة. أجب عن كل الأسئلة ثم اضغط «صحّح الامتحان» لترى علامتك والإجابات النموذجية. لا توجد مساعدة ولا تصحيح فوري هنا.',
    sections: [
        {
            n: 1, title: 'التمرين الأول', marks: 6, lead: 'أجب عن الأسئلة الأربعة (1.5 علامة لكل سؤال).',
            questions: [
                { prompt: <>جهاز يعمل على <F>220 V</F> وشدة التيار فيه <F>5 A</F>. ما قدرته بالواط؟</>, fields: [{ id: 's1q1', label: 'القدرة', accept: ['1100'], target: '1100', marks: 1.5, answer: <><F>P = 220 × 5 = 1100 W</F>.</> }] },
                { prompt: <>جهاز قدرته <F>500 W</F> يعمل <F>4</F> ساعات. ما الطاقة المستهلكة بالكيلوواط ساعة؟</>, fields: [{ id: 's1q2', label: 'الطاقة', accept: ['2'], target: '2', marks: 1.5, answer: <><F>P = 0,5 kW</F> و <F>E = 0,5 × 4 = 2 kWh</F>.</> }] },
                { prompt: <>طاقة مقدارها <F>7200000 J</F>. كم تساوي بالكيلوواط ساعة؟</>, fields: [{ id: 's1q3', label: 'الطاقة', accept: ['2'], target: '2', marks: 1.5, answer: <><F>7200000/3600000 = 2 kWh</F>.</> }] },
                { prompt: <>مصباح قدرته <F>100 W</F> على <F>220 V</F>. ما شدة التيار فيه، بالتقريب إلى جزء من مئة؟</>, fields: [{ id: 's1q4', label: 'الشدة', accept: ['0.45', '0,45'], target: '0.45', marks: 1.5, answer: <><F>I = 100/220 ≈ 0,45 A</F>.</> }] },
            ],
        },
        {
            n: 2, title: 'التمرين الثاني', marks: 7, lead: 'أكمل الطاقة المستهلكة بالكيلوواط ساعة (علامة لكل خانة)، ثم أجب عن السؤالين.',
            table: {
                head: ['القدرة (W)', 'المدة (h)', 'الطاقة (kWh)'],
                rows: [
                    ['500', '4', { id: 's2r1', label: 'طاقة 1', accept: ['2'], target: '2', marks: 1, answer: <><F>0,5 × 4 = 2 kWh</F>.</> }],
                    ['2000', '3', { id: 's2r2', label: 'طاقة 2', accept: ['6'], target: '6', marks: 1, answer: <><F>2 × 3 = 6 kWh</F>.</> }],
                    ['100', '10', { id: 's2r3', label: 'طاقة 3', accept: ['1'], target: '1', marks: 1, answer: <><F>0,1 × 10 = 1 kWh</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>سخان <F>2000 W</F> على <F>220 V</F>. ما شدة التيار فيه، بالتقريب إلى جزء من عشرة؟</>, fields: [{ id: 's2q1', label: 'الشدة', accept: ['9.1', '9,1'], target: '9.1', marks: 2, answer: <><F>2000/220 ≈ 9,1 A</F>.</> }] },
                { prompt: <>إذا كان سعر الكيلوواط ساعة <F>0,1</F> وحدة نقدية، فما كلفة <F>6 kWh</F>؟</>, fields: [{ id: 's2q2', label: 'الكلفة', accept: ['0.6', '0,6'], target: '0.6', marks: 2, answer: <><F>6 × 0,1 = 0,6</F> وحدة نقدية.</> }] },
            ],
        },
        {
            n: 3, title: 'التمرين الثالث', marks: 7, lead: 'أجب عن الأسئلة الثلاثة.',
            questions: [
                { prompt: <>استهلك منزل <F>4 kWh</F> في يوم، وسعر الكيلوواط ساعة <F>0,15</F>. ما الكلفة؟</>, fields: [{ id: 's3q1', label: 'الكلفة', accept: ['0.6', '0,6'], target: '0.6', marks: 2, answer: <><F>4 × 0,15 = 0,6</F> وحدة نقدية.</> }] },
                { prompt: <>طاقة <F>2 kWh</F>. كم تساوي بالجول؟</>, fields: [{ id: 's3q2', label: 'بالجول', accept: ['7200000', '7.2e6', '7,2x10⁶'], target: '7200000', marks: 2, answer: <><F>2 × 3,6 × 10⁶ = 7200000 J</F>.</> }] },
                { prompt: <>ثلاثة أجهزة قدراتها <F>1100 W</F> و <F>2000 W</F> و <F>500 W</F> على <F>220 V</F>. ما شدة التيار الكلية، بالتقريب إلى جزء من عشرة؟</>, fields: [{ id: 's3q3', label: 'الشدة', accept: ['16.4', '16,4'], target: '16.4', marks: 3, answer: <>القدرة الكلية <F>1100 + 2000 + 500 = 3600 W</F>، و <F>I = 3600/220 ≈ 16,4 A</F>.</> }] },
            ],
        },
    ],
};

const fr: Exam = {
    title: 'Petit examen — Puissance et énergie électrique',
    fact: 'Physique · Chapitre 5 · Puissance et énergie électrique',
    duration: '30 minutes',
    total: 20,
    intro: 'Trois exercices comme sur une copie de classe, avec des points par question. Répondez à tout, puis appuyez sur « Corriger l’examen » pour voir votre note et le corrigé. Ici, pas d’indice et pas de correction au fur et à mesure.',
    sections: [
        {
            n: 1, title: 'Exercice 1', marks: 6, lead: 'Répondez aux quatre questions (1,5 point par question).',
            questions: [
                { prompt: <>Un appareil sous <F>220 V</F> traversé par <F>5 A</F>. Quelle est sa puissance en watts ?</>, fields: [{ id: 's1q1', label: 'Puissance', accept: ['1100'], target: '1100', marks: 1.5, answer: <><F>P = 220 × 5 = 1100 W</F>.</> }] },
                { prompt: <>Un appareil de <F>500 W</F> fonctionne <F>4</F> heures. Quelle énergie en kWh ?</>, fields: [{ id: 's1q2', label: 'Énergie', accept: ['2'], target: '2', marks: 1.5, answer: <><F>P = 0,5 kW</F> et <F>E = 0,5 × 4 = 2 kWh</F>.</> }] },
                { prompt: <>Une énergie de <F>7200000 J</F>. Combien de kWh ?</>, fields: [{ id: 's1q3', label: 'Énergie', accept: ['2'], target: '2', marks: 1.5, answer: <><F>7200000/3600000 = 2 kWh</F>.</> }] },
                { prompt: <>Une lampe de <F>100 W</F> sous <F>220 V</F>. Quelle intensité, au centième près ?</>, fields: [{ id: 's1q4', label: 'Intensité', accept: ['0.45', '0,45'], target: '0.45', marks: 1.5, answer: <><F>I = 100/220 ≈ 0,45 A</F>.</> }] },
            ],
        },
        {
            n: 2, title: 'Exercice 2', marks: 7, lead: 'Complétez l’énergie en kWh (1 point par case), puis répondez aux deux questions.',
            table: {
                head: ['Puissance (W)', 'Durée (h)', 'Énergie (kWh)'],
                rows: [
                    ['500', '4', { id: 's2r1', label: 'énergie 1', accept: ['2'], target: '2', marks: 1, answer: <><F>0,5 × 4 = 2 kWh</F>.</> }],
                    ['2000', '3', { id: 's2r2', label: 'énergie 2', accept: ['6'], target: '6', marks: 1, answer: <><F>2 × 3 = 6 kWh</F>.</> }],
                    ['100', '10', { id: 's2r3', label: 'énergie 3', accept: ['1'], target: '1', marks: 1, answer: <><F>0,1 × 10 = 1 kWh</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>Un chauffe-eau de <F>2000 W</F> sous <F>220 V</F>. Quelle intensité, au dixième près ?</>, fields: [{ id: 's2q1', label: 'Intensité', accept: ['9.1', '9,1'], target: '9.1', marks: 2, answer: <><F>2000/220 ≈ 9,1 A</F>.</> }] },
                { prompt: <>Si le kWh coûte <F>0,1</F>, combien coûtent <F>6 kWh</F> ?</>, fields: [{ id: 's2q2', label: 'Coût', accept: ['0.6', '0,6'], target: '0.6', marks: 2, answer: <><F>6 × 0,1 = 0,6</F>.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercice 3', marks: 7, lead: 'Répondez aux trois questions.',
            questions: [
                { prompt: <>Un logement consomme <F>4 kWh</F> par jour, le kWh coûte <F>0,15</F>. Quel est le coût ?</>, fields: [{ id: 's3q1', label: 'Coût', accept: ['0.6', '0,6'], target: '0.6', marks: 2, answer: <><F>4 × 0,15 = 0,6</F>.</> }] },
                { prompt: <>Une énergie de <F>2 kWh</F>. Combien de joules ?</>, fields: [{ id: 's3q2', label: 'En joules', accept: ['7200000', '7.2e6'], target: '7200000', marks: 2, answer: <><F>2 × 3,6 × 10⁶ = 7200000 J</F>.</> }] },
                { prompt: <>Trois appareils de <F>1100 W</F>, <F>2000 W</F> et <F>500 W</F> sous <F>220 V</F>. Quelle est l’intensité totale, au dixième près ?</>, fields: [{ id: 's3q3', label: 'Intensité', accept: ['16.4', '16,4'], target: '16.4', marks: 3, answer: <>Puissance totale <F>1100 + 2000 + 500 = 3600 W</F>, et <F>I = 3600/220 ≈ 16,4 A</F>.</> }] },
            ],
        },
    ],
};

const en: Exam = {
    title: 'Small exam — Electrical power and energy',
    fact: 'Physics · Chapter 5 · Electrical power and energy',
    duration: '30 minutes',
    total: 20,
    intro: 'Three exercises the way a school paper sets them, with marks on every question. Answer everything, then press “Mark the exam” to see your score and the model answers. There are no hints and no checking as you go here.',
    sections: [
        {
            n: 1, title: 'Exercise 1', marks: 6, lead: 'Answer the four questions (1.5 marks each).',
            questions: [
                { prompt: <>An appliance on <F>220 V</F> draws <F>5 A</F>. What is its power in watts?</>, fields: [{ id: 's1q1', label: 'Power', accept: ['1100'], target: '1100', marks: 1.5, answer: <><F>P = 220 × 5 = 1100 W</F>.</> }] },
                { prompt: <>A <F>500 W</F> appliance runs for <F>4</F> hours. What energy in kWh?</>, fields: [{ id: 's1q2', label: 'Energy', accept: ['2'], target: '2', marks: 1.5, answer: <><F>P = 0.5 kW</F> and <F>E = 0.5 × 4 = 2 kWh</F>.</> }] },
                { prompt: <>An energy of <F>7200000 J</F>. How many kWh?</>, fields: [{ id: 's1q3', label: 'Energy', accept: ['2'], target: '2', marks: 1.5, answer: <><F>7200000/3600000 = 2 kWh</F>.</> }] },
                { prompt: <>A <F>100 W</F> lamp on <F>220 V</F>. What current, to the nearest hundredth?</>, fields: [{ id: 's1q4', label: 'Current', accept: ['0.45', '0,45'], target: '0.45', marks: 1.5, answer: <><F>I = 100/220 ≈ 0.45 A</F>.</> }] },
            ],
        },
        {
            n: 2, title: 'Exercise 2', marks: 7, lead: 'Complete the energy column in kWh (1 mark per cell), then answer the two questions.',
            table: {
                head: ['Power (W)', 'Time (h)', 'Energy (kWh)'],
                rows: [
                    ['500', '4', { id: 's2r1', label: 'energy 1', accept: ['2'], target: '2', marks: 1, answer: <><F>0.5 × 4 = 2 kWh</F>.</> }],
                    ['2000', '3', { id: 's2r2', label: 'energy 2', accept: ['6'], target: '6', marks: 1, answer: <><F>2 × 3 = 6 kWh</F>.</> }],
                    ['100', '10', { id: 's2r3', label: 'energy 3', accept: ['1'], target: '1', marks: 1, answer: <><F>0.1 × 10 = 1 kWh</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>A <F>2000 W</F> heater on <F>220 V</F>. What current, to one decimal place?</>, fields: [{ id: 's2q1', label: 'Current', accept: ['9.1', '9,1'], target: '9.1', marks: 2, answer: <><F>2000/220 ≈ 9.1 A</F>.</> }] },
                { prompt: <>If one kWh costs <F>0.1</F>, what do <F>6 kWh</F> cost?</>, fields: [{ id: 's2q2', label: 'Cost', accept: ['0.6', '0,6'], target: '0.6', marks: 2, answer: <><F>6 × 0.1 = 0.6</F>.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercise 3', marks: 7, lead: 'Answer the three questions.',
            questions: [
                { prompt: <>A home uses <F>4 kWh</F> a day at <F>0.15</F> per kWh. What is the cost?</>, fields: [{ id: 's3q1', label: 'Cost', accept: ['0.6', '0,6'], target: '0.6', marks: 2, answer: <><F>4 × 0.15 = 0.6</F>.</> }] },
                { prompt: <>An energy of <F>2 kWh</F>. How many joules?</>, fields: [{ id: 's3q2', label: 'In joules', accept: ['7200000', '7.2e6'], target: '7200000', marks: 2, answer: <><F>2 × 3.6 × 10⁶ = 7200000 J</F>.</> }] },
                { prompt: <>Three appliances of <F>1100 W</F>, <F>2000 W</F> and <F>500 W</F> on <F>220 V</F>. What is the total current, to one decimal place?</>, fields: [{ id: 's3q3', label: 'Current', accept: ['16.4', '16,4'], target: '16.4', marks: 3, answer: <>Total power <F>1100 + 2000 + 500 = 3600 W</F>, and <F>I = 3600/220 ≈ 16.4 A</F>.</> }] },
            ],
        },
    ],
};

export const p5Exam = { ar, fr, en };
