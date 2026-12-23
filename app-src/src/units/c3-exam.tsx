import React from 'react';
import { F } from '../lesson';
import { Exam } from '../exam';

/* Chemistry unit 3, a school-style mini exam: three exercises, 20 marks, 30 minutes. */

const ar: Exam = {
    title: 'امتحان صغير — الرابطة الكيميائية',
    fact: 'كيمياء · الوحدة 3 · الرابطة الكيميائية',
    duration: '30 دقيقة',
    total: 20,
    intro: 'ثلاثة تمارين كما في ورقة المدرسة، ولكل سؤال علامة. أجب عن كل الأسئلة ثم اضغط «صحّح الامتحان» لترى علامتك والإجابات النموذجية. لا توجد مساعدة ولا تصحيح فوري هنا.',
    sections: [
        {
            n: 1, title: 'التمرين الأول', marks: 6, lead: 'أجب عن الأسئلة الأربعة (1.5 علامة لكل سؤال).',
            questions: [
                { prompt: <>ذرة <F>Na</F> <F>(Z = 11)</F> فقدت إلكتروناً واحداً. ما شحنة الشاردة الناتجة؟</>, fields: [{ id: 's1q1', label: 'الشحنة', accept: ['+1', '1+', '1'], marks: 1.5, answer: <>الشحنة <F>+1</F>، لأنها فقدت إلكتروناً سالباً واحداً.</> }] },
                { prompt: <>ذرة <F>Cl</F> <F>(Z = 17)</F> كسبت إلكتروناً واحداً. ما شحنة الشاردة الناتجة؟</>, fields: [{ id: 's1q2', label: 'الشحنة', accept: ['-1', '1-'], marks: 1.5, answer: <>الشحنة <F>−1</F>، لأنها كسبت إلكتروناً سالباً.</> }] },
                { prompt: <>ما صيغة المركب الناتج من <F>Mg²⁺</F> و <F>Cl⁻</F>؟</>, fields: [{ id: 's1q3', label: 'الصيغة', accept: ['mgcl2'], marks: 1.5, answer: <><F>MgCl2</F>، لأن <F>(+2) + 2 × (−1) = 0</F>.</> }] },
                { prompt: <>كم إلكتروناً يشترك كل هيدروجين في جزيء <F>H2</F>؟</>, fields: [{ id: 's1q4', label: 'العدد', accept: ['1'], target: '1', marks: 1.5, answer: <>إلكترون واحد، فيصير لكل ذرة إلكترونان مشتركان.</> }] },
            ],
        },
        {
            n: 2, title: 'التمرين الثاني', marks: 7, lead: 'أكمل شحنة الشاردة في الجدول (علامة لكل خانة)، ثم أجب عن السؤالين.',
            table: {
                head: ['الذرة', 'الشحنة المكتسبة أو المفقودة', 'الشاردة'],
                rows: [
                    ['Na (Z=11)', 'فقدت إلكتروناً', { id: 's2r1', label: 'شحنة Na', accept: ['+1', '1+', '1'], marks: 1, answer: <><F>Na⁺</F> بشحنة <F>+1</F>.</> }],
                    ['Cl (Z=17)', 'كسبت إلكتروناً', { id: 's2r2', label: 'شحنة Cl', accept: ['-1', '1-'], marks: 1, answer: <><F>Cl⁻</F> بشحنة <F>−1</F>.</> }],
                    ['Mg (Z=12)', 'فقدت إلكترونين', { id: 's2r3', label: 'شحنة Mg', accept: ['+2', '2+'], marks: 1, answer: <><F>Mg²⁺</F> بشحنة <F>+2</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>ما نوع الرابطة في جزيء الماء <F>H2O</F>؟</>, fields: [{ id: 's2q1', label: 'النوع', accept: ['تساهمية', 'التساهمية', 'تساهميه', 'covalent'], marks: 2, answer: <>تساهمية: الأكسجين والهيدروجين لافلزان يتشاركان إلكترونات.</> }] },
                { prompt: <>ما نوع الرابطة في <F>NaCl</F>؟</>, fields: [{ id: 's2q2', label: 'النوع', accept: ['أيونية', 'الايونية', 'ايونيه', 'ionic'], marks: 2, answer: <>أيونية: انتقل إلكترون من <F>Na</F> إلى <F>Cl</F> فتكوّنت شاردتان متجاذبتان.</> }] },
            ],
        },
        {
            n: 3, title: 'التمرين الثالث', marks: 7, lead: 'أجب عن الأسئلة الثلاثة.',
            questions: [
                { prompt: <>ما صيغة المركب الناتج من <F>Ca²⁺</F> و <F>Cl⁻</F>؟</>, fields: [{ id: 's3q1', label: 'الصيغة', accept: ['cacl2'], marks: 3, answer: <><F>CaCl2</F>، لأن <F>(+2) + 2 × (−1) = 0</F>.</> }] },
                { prompt: <>لماذا يوصل محلول <F>NaCl</F> التيار الكهربائي؟</>, fields: [{ id: 's3q2', label: 'السبب', accept: ['لأن الشوارد حرة الحركة', 'شوارد حرة', 'الشوارد'], marks: 2, answer: <>لأن شوارده حرة الحركة في المحلول فتحمل التيار.</> }] },
                { prompt: <>لماذا تتكون الرابطة الأيونية بين فلز ولافلز؟</>, fields: [{ id: 's3q3', label: 'السبب', accept: ['لأن الفلز يفقد واللافلز يكسب', 'انتقال الإلكترونات', 'تجاذب الشاردتين'], marks: 2, answer: <>لأن الفلز يفقد إلكترونات فيصير شاردة موجبة، واللافلز يكسبها فيصير شاردة سالبة، فيتجاذبان كهربائياً.</> }] },
            ],
        },
    ],
};

const fr: Exam = {
    title: 'Petit examen — Liaison chimique',
    fact: 'Chimie · Unité 3 · Liaison chimique',
    duration: '30 minutes',
    total: 20,
    intro: 'Trois exercices comme sur une copie de classe, avec des points par question. Répondez à tout, puis appuyez sur « Corriger l’examen » pour voir votre note et le corrigé. Ici, pas d’indice et pas de correction au fur et à mesure.',
    sections: [
        {
            n: 1, title: 'Exercice 1', marks: 6, lead: 'Répondez aux quatre questions (1,5 point par question).',
            questions: [
                { prompt: <>Un atome de <F>Na</F> <F>(Z = 11)</F> perd un électron. Quelle est la charge de l’ion formé ?</>, fields: [{ id: 's1q1', label: 'Charge', accept: ['+1', '1+', '1'], marks: 1.5, answer: <>Charge <F>+1</F> : il a perdu un électron négatif.</> }] },
                { prompt: <>Un atome de <F>Cl</F> <F>(Z = 17)</F> gagne un électron. Quelle est la charge de l’ion ?</>, fields: [{ id: 's1q2', label: 'Charge', accept: ['-1', '1-'], marks: 1.5, answer: <>Charge <F>−1</F> : il a gagné un électron.</> }] },
                { prompt: <>Quelle est la formule du composé formé de <F>Mg²⁺</F> et <F>Cl⁻</F> ?</>, fields: [{ id: 's1q3', label: 'Formule', accept: ['mgcl2'], marks: 1.5, answer: <><F>MgCl2</F>, car <F>(+2) + 2 × (−1) = 0</F>.</> }] },
                { prompt: <>Combien d’électrons chaque hydrogène met-il en commun dans <F>H2</F> ?</>, fields: [{ id: 's1q4', label: 'Nombre', accept: ['1'], target: '1', marks: 1.5, answer: <>Un électron : chaque atome en a alors deux en commun.</> }] },
            ],
        },
        {
            n: 2, title: 'Exercice 2', marks: 7, lead: 'Complétez la charge de l’ion (1 point par case), puis répondez aux deux questions.',
            table: {
                head: ['Atome', 'Gain ou perte', 'Ion'],
                rows: [
                    ['Na (Z=11)', 'perd 1 électron', { id: 's2r1', label: 'charge Na', accept: ['+1', '1+', '1'], marks: 1, answer: <><F>Na⁺</F>, charge <F>+1</F>.</> }],
                    ['Cl (Z=17)', 'gagne 1 électron', { id: 's2r2', label: 'charge Cl', accept: ['-1', '1-'], marks: 1, answer: <><F>Cl⁻</F>, charge <F>−1</F>.</> }],
                    ['Mg (Z=12)', 'perd 2 électrons', { id: 's2r3', label: 'charge Mg', accept: ['+2', '2+'], marks: 1, answer: <><F>Mg²⁺</F>, charge <F>+2</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>Quel type de liaison dans la molécule d’eau <F>H2O</F> ?</>, fields: [{ id: 's2q1', label: 'Type', accept: ['covalente', 'covalent'], marks: 2, answer: <>Covalente : oxygène et hydrogène mettent des électrons en commun.</> }] },
                { prompt: <>Quel type de liaison dans <F>NaCl</F> ?</>, fields: [{ id: 's2q2', label: 'Type', accept: ['ionique', 'ionic'], marks: 2, answer: <>Ionique : un électron passe de <F>Na</F> à <F>Cl</F>, deux ions se forment et s’attirent.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercice 3', marks: 7, lead: 'Répondez aux trois questions.',
            questions: [
                { prompt: <>Quelle est la formule du composé formé de <F>Ca²⁺</F> et <F>Cl⁻</F> ?</>, fields: [{ id: 's3q1', label: 'Formule', accept: ['cacl2'], marks: 3, answer: <><F>CaCl2</F>, car <F>(+2) + 2 × (−1) = 0</F>.</> }] },
                { prompt: <>Pourquoi une solution de <F>NaCl</F> conduit-elle le courant ?</>, fields: [{ id: 's3q2', label: 'Raison', accept: ['ions libres', 'les ions sont libres', 'ions'], marks: 2, answer: <>Parce que ses ions sont libres de se déplacer dans la solution et portent le courant.</> }] },
                { prompt: <>Pourquoi une liaison ionique se forme-t-elle entre un métal et un non-métal ?</>, fields: [{ id: 's3q3', label: 'Raison', accept: ['le metal perd des electrons', 'transfert delectrons', 'attraction des ions'], marks: 2, answer: <>Le métal perd des électrons et devient un ion positif, le non-métal en gagne et devient un ion négatif : les deux ions s’attirent.</> }] },
            ],
        },
    ],
};

const en: Exam = {
    title: 'Small exam — Chemical bonding',
    fact: 'Chemistry · Unit 3 · Chemical bonding',
    duration: '30 minutes',
    total: 20,
    intro: 'Three exercises the way a school paper sets them, with marks on every question. Answer everything, then press “Mark the exam” to see your score and the model answers. There are no hints and no checking as you go here.',
    sections: [
        {
            n: 1, title: 'Exercise 1', marks: 6, lead: 'Answer the four questions (1.5 marks each).',
            questions: [
                { prompt: <>A <F>Na</F> atom <F>(Z = 11)</F> loses one electron. What is the charge of the ion formed?</>, fields: [{ id: 's1q1', label: 'Charge', accept: ['+1', '1+', '1'], marks: 1.5, answer: <>Charge <F>+1</F>: it lost one negative electron.</> }] },
                { prompt: <>A <F>Cl</F> atom <F>(Z = 17)</F> gains one electron. What is the charge of the ion?</>, fields: [{ id: 's1q2', label: 'Charge', accept: ['-1', '1-'], marks: 1.5, answer: <>Charge <F>−1</F>: it gained one electron.</> }] },
                { prompt: <>What is the formula of the compound formed from <F>Mg²⁺</F> and <F>Cl⁻</F>?</>, fields: [{ id: 's1q3', label: 'Formula', accept: ['mgcl2'], marks: 1.5, answer: <><F>MgCl2</F>, because <F>(+2) + 2 × (−1) = 0</F>.</> }] },
                { prompt: <>How many electrons does each hydrogen share in <F>H2</F>?</>, fields: [{ id: 's1q4', label: 'Number', accept: ['1'], target: '1', marks: 1.5, answer: <>One electron, so each atom then has two shared electrons.</> }] },
            ],
        },
        {
            n: 2, title: 'Exercise 2', marks: 7, lead: 'Complete the ion charge (1 mark per cell), then answer the two questions.',
            table: {
                head: ['Atom', 'Gain or loss', 'Ion'],
                rows: [
                    ['Na (Z=11)', 'loses 1 electron', { id: 's2r1', label: 'charge Na', accept: ['+1', '1+', '1'], marks: 1, answer: <><F>Na⁺</F>, charge <F>+1</F>.</> }],
                    ['Cl (Z=17)', 'gains 1 electron', { id: 's2r2', label: 'charge Cl', accept: ['-1', '1-'], marks: 1, answer: <><F>Cl⁻</F>, charge <F>−1</F>.</> }],
                    ['Mg (Z=12)', 'loses 2 electrons', { id: 's2r3', label: 'charge Mg', accept: ['+2', '2+'], marks: 1, answer: <><F>Mg²⁺</F>, charge <F>+2</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>What type of bond is in a water molecule <F>H2O</F>?</>, fields: [{ id: 's2q1', label: 'Type', accept: ['covalent'], marks: 2, answer: <>Covalent: oxygen and hydrogen share electrons.</> }] },
                { prompt: <>What type of bond is in <F>NaCl</F>?</>, fields: [{ id: 's2q2', label: 'Type', accept: ['ionic'], marks: 2, answer: <>Ionic: an electron moves from <F>Na</F> to <F>Cl</F>, and the two ions attract.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercise 3', marks: 7, lead: 'Answer the three questions.',
            questions: [
                { prompt: <>What is the formula of the compound formed from <F>Ca²⁺</F> and <F>Cl⁻</F>?</>, fields: [{ id: 's3q1', label: 'Formula', accept: ['cacl2'], marks: 3, answer: <><F>CaCl2</F>, because <F>(+2) + 2 × (−1) = 0</F>.</> }] },
                { prompt: <>Why does a <F>NaCl</F> solution conduct electricity?</>, fields: [{ id: 's3q2', label: 'Reason', accept: ['free ions', 'ions are free', 'ions'], marks: 2, answer: <>Because its ions move freely in the solution and carry the current.</> }] },
                { prompt: <>Why does an ionic bond form between a metal and a non-metal?</>, fields: [{ id: 's3q3', label: 'Reason', accept: ['the metal loses electrons', 'electron transfer', 'ions attract'], marks: 2, answer: <>The metal loses electrons and becomes a positive ion, the non-metal gains them and becomes a negative ion: the two ions attract.</> }] },
            ],
        },
    ],
};

export const c3Exam = { ar, fr, en };
