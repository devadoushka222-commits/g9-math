import React from 'react';
import { F } from '../lesson';
import { Exam } from '../exam';

/* Physics unit 10, a school-style mini exam: three exercises, 20 marks, 30 minutes. */

const ar: Exam = {
    title: 'امتحان صغير — الضغط في السوائل',
    fact: 'فيزياء · الفصل 10 · الضغط في السوائل',
    duration: '30 دقيقة',
    total: 20,
    intro: 'ثلاثة تمارين كما في ورقة المدرسة، ولكل سؤال علامة. أجب عن كل الأسئلة ثم اضغط «صحّح الامتحان» لترى علامتك والإجابات النموذجية. لا توجد مساعدة ولا تصحيح فوري هنا.',
    sections: [
        {
            n: 1, title: 'التمرين الأول', marks: 6, lead: 'اعتمد <F>g = 9,8 N/kg</F>. أجب عن الأسئلة الأربعة (1.5 علامة لكل سؤال).',
            questions: [
                { prompt: <>قوة ضاغطة <F>60 N</F> على مساحة <F>0,03 m²</F>. ما الضغط بالباسكال؟</>, fields: [{ id: 's1q1', label: 'الضغط', accept: ['2000'], target: '2000', marks: 1.5, answer: <><F>P = 60/0,03 = 2000 Pa</F>.</> }] },
                { prompt: <>ماء على عمق <F>2 m</F> وكثافته <F>1000 kg/m³</F>. ما الضغط النسبي عند هذا العمق؟</>, fields: [{ id: 's1q2', label: 'الضغط', accept: ['19600'], target: '19600', marks: 1.5, answer: <><F>P = 1000 × 9,8 × 2 = 19600 Pa</F>.</> }] },
                { prompt: <>إذا تضاعفت المساحة وبقيت القوة نفسها، فماذا يحدث للضغط؟</>, fields: [{ id: 's1q3', label: 'الجواب', accept: ['ينقص إلى النصف', 'ينقص للنصف', 'ينصف'], marks: 1.5, answer: <>ينقص إلى النصف، لأن الضغط يتناسب عكساً مع المساحة.</> }] },
                { prompt: <>في أوعية متصلة فيها سائل ساكن، كيف يكون سطح السائل؟</>, fields: [{ id: 's1q4', label: 'الجواب', accept: ['في المستوى الأفقي نفسه', 'المستوى الأفقي', 'أفقي'], marks: 1.5, answer: <>في المستوى الأفقي نفسه في كل الأوعية، أياً كان شكلها.</> }] },
            ],
        },
        {
            n: 2, title: 'التمرين الثاني', marks: 7, lead: 'أكمل الضغط في الجدول (علامة لكل خانة)، ثم أجب عن السؤالين.',
            table: {
                head: ['القوة (N)', 'المساحة (m²)', 'الضغط (Pa)'],
                rows: [
                    ['60', '0,03', { id: 's2r1', label: 'ضغط 1', accept: ['2000'], target: '2000', marks: 1, answer: <><F>60/0,03 = 2000 Pa</F>.</> }],
                    ['200', '0,5', { id: 's2r2', label: 'ضغط 2', accept: ['400'], target: '400', marks: 1, answer: <><F>200/0,5 = 400 Pa</F>.</> }],
                    ['100', '0,2', { id: 's2r3', label: 'ضغط 3', accept: ['500'], target: '500', marks: 1, answer: <><F>100/0,2 = 500 Pa</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>ما الضغط النسبي في الماء على عمق <F>3 m</F>؟</>, fields: [{ id: 's2q1', label: 'الضغط', accept: ['29400'], target: '29400', marks: 2, answer: <><F>1000 × 9,8 × 3 = 29400 Pa</F>.</> }] },
                { prompt: <>إذا نقصت المساحة إلى النصف وبقيت القوة نفسها، فماذا يحدث للضغط؟</>, fields: [{ id: 's2q2', label: 'الجواب', accept: ['يتضاعف', 'يزيد إلى الضعف', 'يضاعف'], marks: 2, answer: <>يتضاعف، لأن الضغط يتناسب عكساً مع المساحة.</> }] },
            ],
        },
        {
            n: 3, title: 'التمرين الثالث', marks: 7, lead: 'أجب عن الأسئلة الثلاثة.',
            questions: [
                { prompt: <>ما الضغط النسبي في الماء على عمق <F>5 m</F>؟</>, fields: [{ id: 's3q1', label: 'الضغط', accept: ['49000'], target: '49000', marks: 2, answer: <><F>1000 × 9,8 × 5 = 49000 Pa</F>.</> }] },
                { prompt: <>ضغط مقداره <F>1500 Pa</F> على مساحة <F>0,02 m²</F>. ما شدة القوة الضاغطة؟</>, fields: [{ id: 's3q2', label: 'القوة', accept: ['30'], target: '30', marks: 2, answer: <><F>F = P × S = 1500 × 0,02 = 30 N</F>.</> }] },
                { prompt: <>لماذا يزداد الضغط في السائل كلما زاد العمق؟</>, fields: [{ id: 's3q3', label: 'السبب', accept: ['لأن العمق يزيد', 'يزداد العمق', 'العمق', 'وزن السائل فوقه'], marks: 3, answer: <>لأن الضغط يتناسب طرداً مع العمق: كلما زاد العمق زاد وزن عمود السائل فوق النقطة، فزاد الضغط.</> }] },
            ],
        },
    ],
};

const fr: Exam = {
    title: 'Petit examen — Pression dans les liquides',
    fact: 'Physique · Chapitre 10 · Pression dans les liquides',
    duration: '30 minutes',
    total: 20,
    intro: 'Trois exercices comme sur une copie de classe, avec des points par question. Répondez à tout, puis appuyez sur « Corriger l’examen » pour voir votre note et le corrigé. Ici, pas d’indice et pas de correction au fur et à mesure.',
    sections: [
        {
            n: 1, title: 'Exercice 1', marks: 6, lead: 'On prend <F>g = 9,8 N/kg</F>. Répondez aux quatre questions (1,5 point par question).',
            questions: [
                { prompt: <>Une force pressante de <F>60 N</F> sur <F>0,03 m²</F>. Quelle est la pression en pascals ?</>, fields: [{ id: 's1q1', label: 'Pression', accept: ['2000'], target: '2000', marks: 1.5, answer: <><F>P = 60/0,03 = 2000 Pa</F>.</> }] },
                { prompt: <>De l’eau à <F>2 m</F> de profondeur (1000 kg/m³). Quelle est la pression relative ?</>, fields: [{ id: 's1q2', label: 'Pression', accept: ['19600'], target: '19600', marks: 1.5, answer: <><F>P = 1000 × 9,8 × 2 = 19600 Pa</F>.</> }] },
                { prompt: <>Si la surface double à force constante, que devient la pression ?</>, fields: [{ id: 's1q3', label: 'Réponse', accept: ['elle diminue de moitie', 'diminue de moitie', 'divisee par deux'], marks: 1.5, answer: <>Elle diminue de moitié : la pression est inversement proportionnelle à la surface.</> }] },
                { prompt: <>Dans des vases communicants, comment est la surface du liquide ?</>, fields: [{ id: 's1q4', label: 'Réponse', accept: ['meme niveau', 'au meme niveau', 'plan horizontal', 'horizontal'], marks: 1.5, answer: <>Au même niveau horizontal dans tous les vases, quelle que soit leur forme.</> }] },
            ],
        },
        {
            n: 2, title: 'Exercice 2', marks: 7, lead: 'Complétez la pression du tableau (1 point par case), puis répondez aux deux questions.',
            table: {
                head: ['Force (N)', 'Surface (m²)', 'Pression (Pa)'],
                rows: [
                    ['60', '0,03', { id: 's2r1', label: 'pression 1', accept: ['2000'], target: '2000', marks: 1, answer: <><F>60/0,03 = 2000 Pa</F>.</> }],
                    ['200', '0,5', { id: 's2r2', label: 'pression 2', accept: ['400'], target: '400', marks: 1, answer: <><F>200/0,5 = 400 Pa</F>.</> }],
                    ['100', '0,2', { id: 's2r3', label: 'pression 3', accept: ['500'], target: '500', marks: 1, answer: <><F>100/0,2 = 500 Pa</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>Quelle est la pression relative dans l’eau à <F>3 m</F> de profondeur ?</>, fields: [{ id: 's2q1', label: 'Pression', accept: ['29400'], target: '29400', marks: 2, answer: <><F>1000 × 9,8 × 3 = 29400 Pa</F>.</> }] },
                { prompt: <>Si la surface est divisée par deux à force constante, que devient la pression ?</>, fields: [{ id: 's2q2', label: 'Réponse', accept: ['elle double', 'double', 'multipliee par deux'], marks: 2, answer: <>Elle double : la pression est inversement proportionnelle à la surface.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercice 3', marks: 7, lead: 'Répondez aux trois questions.',
            questions: [
                { prompt: <>Quelle est la pression relative dans l’eau à <F>5 m</F> de profondeur ?</>, fields: [{ id: 's3q1', label: 'Pression', accept: ['49000'], target: '49000', marks: 2, answer: <><F>1000 × 9,8 × 5 = 49000 Pa</F>.</> }] },
                { prompt: <>Une pression de <F>1500 Pa</F> sur <F>0,02 m²</F>. Quelle est la force pressante ?</>, fields: [{ id: 's3q2', label: 'Force', accept: ['30'], target: '30', marks: 2, answer: <><F>F = P × S = 1500 × 0,02 = 30 N</F>.</> }] },
                { prompt: <>Pourquoi la pression augmente-t-elle avec la profondeur ?</>, fields: [{ id: 's3q3', label: 'Raison', accept: ['la profondeur augmente', 'profondeur', 'poids du liquide au dessus'], marks: 3, answer: <>Parce qu’elle est proportionnelle à la profondeur : plus on descend, plus la colonne de liquide au-dessus est lourde.</> }] },
            ],
        },
    ],
};

const en: Exam = {
    title: 'Small exam — Pressure in liquids',
    fact: 'Physics · Chapter 10 · Pressure in liquids',
    duration: '30 minutes',
    total: 20,
    intro: 'Three exercises the way a school paper sets them, with marks on every question. Answer everything, then press “Mark the exam” to see your score and the model answers. There are no hints and no checking as you go here.',
    sections: [
        {
            n: 1, title: 'Exercise 1', marks: 6, lead: 'Take <F>g = 9.8 N/kg</F>. Answer the four questions (1.5 marks each).',
            questions: [
                { prompt: <>A force of <F>60 N</F> on <F>0.03 m²</F>. What is the pressure in pascals?</>, fields: [{ id: 's1q1', label: 'Pressure', accept: ['2000'], target: '2000', marks: 1.5, answer: <><F>P = 60/0.03 = 2000 Pa</F>.</> }] },
                { prompt: <>Water at <F>2 m</F> depth (1000 kg/m³). What is the gauge pressure?</>, fields: [{ id: 's1q2', label: 'Pressure', accept: ['19600'], target: '19600', marks: 1.5, answer: <><F>P = 1000 × 9.8 × 2 = 19600 Pa</F>.</> }] },
                { prompt: <>If the area doubles at constant force, what happens to the pressure?</>, fields: [{ id: 's1q3', label: 'Answer', accept: ['it halves', 'halves', 'half'], marks: 1.5, answer: <>It halves: pressure is inversely proportional to area.</> }] },
                { prompt: <>In connected vessels, how does the liquid surface sit?</>, fields: [{ id: 's1q4', label: 'Answer', accept: ['same level', 'at the same level', 'horizontal'], marks: 1.5, answer: <>At the same horizontal level in every vessel, whatever its shape.</> }] },
            ],
        },
        {
            n: 2, title: 'Exercise 2', marks: 7, lead: 'Complete the pressure column (1 mark per cell), then answer the two questions.',
            table: {
                head: ['Force (N)', 'Area (m²)', 'Pressure (Pa)'],
                rows: [
                    ['60', '0.03', { id: 's2r1', label: 'pressure 1', accept: ['2000'], target: '2000', marks: 1, answer: <><F>60/0.03 = 2000 Pa</F>.</> }],
                    ['200', '0.5', { id: 's2r2', label: 'pressure 2', accept: ['400'], target: '400', marks: 1, answer: <><F>200/0.5 = 400 Pa</F>.</> }],
                    ['100', '0.2', { id: 's2r3', label: 'pressure 3', accept: ['500'], target: '500', marks: 1, answer: <><F>100/0.2 = 500 Pa</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>What is the gauge pressure in water at <F>3 m</F> depth?</>, fields: [{ id: 's2q1', label: 'Pressure', accept: ['29400'], target: '29400', marks: 2, answer: <><F>1000 × 9.8 × 3 = 29400 Pa</F>.</> }] },
                { prompt: <>If the area is halved at constant force, what happens to the pressure?</>, fields: [{ id: 's2q2', label: 'Answer', accept: ['it doubles', 'doubles'], marks: 2, answer: <>It doubles: pressure is inversely proportional to area.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercise 3', marks: 7, lead: 'Answer the three questions.',
            questions: [
                { prompt: <>What is the gauge pressure in water at <F>5 m</F> depth?</>, fields: [{ id: 's3q1', label: 'Pressure', accept: ['49000'], target: '49000', marks: 2, answer: <><F>1000 × 9.8 × 5 = 49000 Pa</F>.</> }] },
                { prompt: <>A pressure of <F>1500 Pa</F> on <F>0.02 m²</F>. What is the force?</>, fields: [{ id: 's3q2', label: 'Force', accept: ['30'], target: '30', marks: 2, answer: <><F>F = P × S = 1500 × 0.02 = 30 N</F>.</> }] },
                { prompt: <>Why does pressure increase with depth?</>, fields: [{ id: 's3q3', label: 'Reason', accept: ['depth increases', 'depth', 'weight of liquid above'], marks: 3, answer: <>Because it is proportional to depth: the deeper you go, the heavier the column of liquid above.</> }] },
            ],
        },
    ],
};

export const p10Exam = { ar, fr, en };
