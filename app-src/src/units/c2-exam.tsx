import React from 'react';
import { F } from '../lesson';
import { Exam } from '../exam';

/* Chemistry unit 2, a school-style mini exam: three exercises, 20 marks, 30 minutes. */

const ar: Exam = {
    title: 'امتحان صغير — توزيع الإلكترونات والجدول الدوري',
    fact: 'كيمياء · الوحدة 2 · توزيع الإلكترونات والجدول الدوري',
    duration: '30 دقيقة',
    total: 20,
    intro: 'ثلاثة تمارين كما في ورقة المدرسة، ولكل سؤال علامة. أجب عن كل الأسئلة ثم اضغط «صحّح الامتحان» لترى علامتك والإجابات النموذجية. لا توجد مساعدة ولا تصحيح فوري هنا.',
    sections: [
        {
            n: 1, title: 'التمرين الأول', marks: 6, lead: 'أجب عن الأسئلة الأربعة (1.5 علامة لكل سؤال).',
            questions: [
                { prompt: <>ذرة عددها الذري <F>Z = 11</F>. ما عدد إلكترونات طبقتها الخارجية؟</>, fields: [{ id: 's1q1', label: 'الإلكترونات', accept: ['1'], target: '1', marks: 1.5, answer: <>التوزيع <F>K2 L8 M1</F>، فإلكترون واحد خارجي.</> }] },
                { prompt: <>ذرة عددها الذري <F>Z = 17</F>. ما عدد الطبقات المشغولة؟</>, fields: [{ id: 's1q2', label: 'الطبقات', accept: ['3'], target: '3', marks: 1.5, answer: <><F>K2 L8 M7</F>، فثلاث طبقات.</> }] },
                { prompt: <>ذرة عددها الذري <F>Z = 12</F>. ما عدد إلكتروناتها الخارجية؟</>, fields: [{ id: 's1q3', label: 'الإلكترونات', accept: ['2'], target: '2', marks: 1.5, answer: <><F>K2 L8 M2</F>، فإلكترونان خارجيان.</> }] },
                { prompt: <>عنصر توزيع إلكتروناته <F>K2 L8</F>. في أي دورة يقع؟</>, fields: [{ id: 's1q4', label: 'الدورة', accept: ['2', 'الثانية', 'الثانيه'], target: '2', marks: 1.5, answer: <>طبقتان مشغولتان، فالدورة الثانية، وهو النيون.</> }] },
            ],
        },
        {
            n: 2, title: 'التمرين الثاني', marks: 7, lead: 'أكمل عدد الإلكترونات الخارجية (علامة لكل خانة)، ثم أجب عن السؤالين.',
            table: {
                head: ['العدد الذري Z', 'التوزيع', 'الإلكترونات الخارجية'],
                rows: [
                    ['11', 'K2 L8 M1', { id: 's2r1', label: 'صف 1', accept: ['1'], target: '1', marks: 1, answer: <>إلكترون واحد في <F>M</F>.</> }],
                    ['17', 'K2 L8 M7', { id: 's2r2', label: 'صف 2', accept: ['7'], target: '7', marks: 1, answer: <>سبعة إلكترونات في <F>M</F>.</> }],
                    ['12', 'K2 L8 M2', { id: 's2r3', label: 'صف 3', accept: ['2'], target: '2', marks: 1, answer: <>إلكترونان في <F>M</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>أي العنصرين يكون خاملاً كيميائياً: ذو العدد الذري <F>10</F> أم ذو العدد الذري <F>11</F>؟ اكتب العدد الذري.</>, fields: [{ id: 's2q1', label: 'العدد الذري', accept: ['10'], target: '10', marks: 2, answer: <>العنصر <F>10</F>، توزيعه <F>K2 L8</F> فطبقته الخارجية ممتلئة، فهو غاز نبيل.</> }] },
                { prompt: <>في أي دورة يقع العنصر ذو العدد الذري <F>17</F>؟</>, fields: [{ id: 's2q2', label: 'الدورة', accept: ['3', 'الثالثة', 'الثالثه'], target: '3', marks: 2, answer: <><F>K2 L8 M7</F>، فثلاث طبقات مشغولة والدورة الثالثة.</> }] },
            ],
        },
        {
            n: 3, title: 'التمرين الثالث', marks: 7, lead: 'أجب عن الأسئلة الثلاثة.',
            questions: [
                { prompt: <>ذرة عددها الذري <F>Z = 10</F>. اكتب عدد إلكترونات طبقتها الخارجية.</>, fields: [{ id: 's3q1', label: 'الإلكترونات', accept: ['8'], target: '8', marks: 2, answer: <><F>K2 L8</F>، فثمانية إلكترونات في الطبقة الخارجية وهي ممتلئة.</> }] },
                { prompt: <>العنصر ذو العدد الذري <F>Z = 11</F>: في أي عمود يقع؟ اكتب رقم الإلكترونات الخارجية.</>, fields: [{ id: 's3q2', label: 'العمود', accept: ['1'], target: '1', marks: 2, answer: <>إلكترون خارجي واحد، فهو في العمود الأول.</> }] },
                { prompt: <>لماذا تتشابه خصائص العناصر الواقعة في العمود نفسه؟</>, fields: [{ id: 's3q3', label: 'السبب', accept: ['لها العدد نفسه من الإلكترونات الخارجية', 'الإلكترونات الخارجية', 'نفس الإلكترونات الخارجية'], marks: 3, answer: <>لأن لها العدد نفسه من الإلكترونات الخارجية، وهي التي تحدد السلوك الكيميائي.</> }] },
            ],
        },
    ],
};

const fr: Exam = {
    title: 'Petit examen — Répartition des électrons et tableau périodique',
    fact: 'Chimie · Unité 2 · Répartition des électrons et tableau périodique',
    duration: '30 minutes',
    total: 20,
    intro: 'Trois exercices comme sur une copie de classe, avec des points par question. Répondez à tout, puis appuyez sur « Corriger l’examen » pour voir votre note et le corrigé. Ici, pas d’indice et pas de correction au fur et à mesure.',
    sections: [
        {
            n: 1, title: 'Exercice 1', marks: 6, lead: 'Répondez aux quatre questions (1,5 point par question).',
            questions: [
                { prompt: <>Un atome de numéro atomique <F>Z = 11</F>. Combien d’électrons sur sa couche externe ?</>, fields: [{ id: 's1q1', label: 'Électrons', accept: ['1'], target: '1', marks: 1.5, answer: <>Répartition <F>K2 L8 M1</F> : un électron externe.</> }] },
                { prompt: <>Un atome de numéro atomique <F>Z = 17</F>. Combien de couches occupées ?</>, fields: [{ id: 's1q2', label: 'Couches', accept: ['3'], target: '3', marks: 1.5, answer: <><F>K2 L8 M7</F> : trois couches.</> }] },
                { prompt: <>Un atome de numéro atomique <F>Z = 12</F>. Combien d’électrons externes ?</>, fields: [{ id: 's1q3', label: 'Électrons', accept: ['2'], target: '2', marks: 1.5, answer: <><F>K2 L8 M2</F> : deux électrons externes.</> }] },
                { prompt: <>Un élément a pour répartition <F>K2 L8</F>. Dans quelle période se trouve-t-il ?</>, fields: [{ id: 's1q4', label: 'Période', accept: ['2', 'deuxieme'], target: '2', marks: 1.5, answer: <>Deux couches occupées : deuxième période, c’est le néon.</> }] },
            ],
        },
        {
            n: 2, title: 'Exercice 2', marks: 7, lead: 'Complétez le nombre d’électrons externes (1 point par case), puis répondez aux deux questions.',
            table: {
                head: ['Z', 'Répartition', 'Électrons externes'],
                rows: [
                    ['11', 'K2 L8 M1', { id: 's2r1', label: 'ligne 1', accept: ['1'], target: '1', marks: 1, answer: <>Un électron sur <F>M</F>.</> }],
                    ['17', 'K2 L8 M7', { id: 's2r2', label: 'ligne 2', accept: ['7'], target: '7', marks: 1, answer: <>Sept électrons sur <F>M</F>.</> }],
                    ['12', 'K2 L8 M2', { id: 's2r3', label: 'ligne 3', accept: ['2'], target: '2', marks: 1, answer: <>Deux électrons sur <F>M</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>Lequel est chimiquement inerte : l’élément de <F>Z = 10</F> ou celui de <F>Z = 11</F> ? Donnez le numéro atomique.</>, fields: [{ id: 's2q1', label: 'Z', accept: ['10'], target: '10', marks: 2, answer: <>L’élément <F>10</F> : sa couche externe <F>K2 L8</F> est saturée, c’est un gaz noble.</> }] },
                { prompt: <>Dans quelle période se trouve l’élément de <F>Z = 17</F> ?</>, fields: [{ id: 's2q2', label: 'Période', accept: ['3', 'troisieme'], target: '3', marks: 2, answer: <><F>K2 L8 M7</F> : trois couches occupées, troisième période.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercice 3', marks: 7, lead: 'Répondez aux trois questions.',
            questions: [
                { prompt: <>Un atome de numéro atomique <F>Z = 10</F>. Combien d’électrons sur sa couche externe ?</>, fields: [{ id: 's3q1', label: 'Électrons', accept: ['8'], target: '8', marks: 2, answer: <><F>K2 L8</F> : huit électrons externes, couche saturée.</> }] },
                { prompt: <>L’élément de <F>Z = 11</F> : dans quelle colonne se trouve-t-il ? Donnez le nombre d’électrons externes.</>, fields: [{ id: 's3q2', label: 'Colonne', accept: ['1'], target: '1', marks: 2, answer: <>Un électron externe : première colonne.</> }] },
                { prompt: <>Pourquoi les éléments d’une même colonne ont-ils des propriétés voisines ?</>, fields: [{ id: 's3q3', label: 'Raison', accept: ['meme nombre delectrons externes', 'electrons externes'], marks: 3, answer: <>Parce qu’ils ont le même nombre d’électrons externes, et ce sont eux qui déterminent le comportement chimique.</> }] },
            ],
        },
    ],
};

const en: Exam = {
    title: 'Small exam — Electron arrangement and the periodic table',
    fact: 'Chemistry · Unit 2 · Electron arrangement and the periodic table',
    duration: '30 minutes',
    total: 20,
    intro: 'Three exercises the way a school paper sets them, with marks on every question. Answer everything, then press “Mark the exam” to see your score and the model answers. There are no hints and no checking as you go here.',
    sections: [
        {
            n: 1, title: 'Exercise 1', marks: 6, lead: 'Answer the four questions (1.5 marks each).',
            questions: [
                { prompt: <>An atom of atomic number <F>Z = 11</F>. How many electrons in its outer shell?</>, fields: [{ id: 's1q1', label: 'Electrons', accept: ['1'], target: '1', marks: 1.5, answer: <>Arrangement <F>K2 L8 M1</F>: one outer electron.</> }] },
                { prompt: <>An atom of atomic number <F>Z = 17</F>. How many occupied shells?</>, fields: [{ id: 's1q2', label: 'Shells', accept: ['3'], target: '3', marks: 1.5, answer: <><F>K2 L8 M7</F>: three shells.</> }] },
                { prompt: <>An atom of atomic number <F>Z = 12</F>. How many outer electrons?</>, fields: [{ id: 's1q3', label: 'Electrons', accept: ['2'], target: '2', marks: 1.5, answer: <><F>K2 L8 M2</F>: two outer electrons.</> }] },
                { prompt: <>An element has the arrangement <F>K2 L8</F>. Which period is it in?</>, fields: [{ id: 's1q4', label: 'Period', accept: ['2', 'second'], target: '2', marks: 1.5, answer: <>Two occupied shells: period 2, this is neon.</> }] },
            ],
        },
        {
            n: 2, title: 'Exercise 2', marks: 7, lead: 'Complete the number of outer electrons (1 mark per cell), then answer the two questions.',
            table: {
                head: ['Z', 'Arrangement', 'Outer electrons'],
                rows: [
                    ['11', 'K2 L8 M1', { id: 's2r1', label: 'row 1', accept: ['1'], target: '1', marks: 1, answer: <>One electron in <F>M</F>.</> }],
                    ['17', 'K2 L8 M7', { id: 's2r2', label: 'row 2', accept: ['7'], target: '7', marks: 1, answer: <>Seven electrons in <F>M</F>.</> }],
                    ['12', 'K2 L8 M2', { id: 's2r3', label: 'row 3', accept: ['2'], target: '2', marks: 1, answer: <>Two electrons in <F>M</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>Which is chemically inert: the element with <F>Z = 10</F> or with <F>Z = 11</F>? Give the atomic number.</>, fields: [{ id: 's2q1', label: 'Z', accept: ['10'], target: '10', marks: 2, answer: <>The one with <F>Z = 10</F>: its outer shell <F>K2 L8</F> is full, so it is a noble gas.</> }] },
                { prompt: <>Which period holds the element with <F>Z = 17</F>?</>, fields: [{ id: 's2q2', label: 'Period', accept: ['3', 'third'], target: '3', marks: 2, answer: <><F>K2 L8 M7</F>: three occupied shells, period 3.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercise 3', marks: 7, lead: 'Answer the three questions.',
            questions: [
                { prompt: <>An atom of atomic number <F>Z = 10</F>. How many electrons in its outer shell?</>, fields: [{ id: 's3q1', label: 'Electrons', accept: ['8'], target: '8', marks: 2, answer: <><F>K2 L8</F>: eight outer electrons, a full shell.</> }] },
                { prompt: <>The element with <F>Z = 11</F>: which column is it in? Give the number of outer electrons.</>, fields: [{ id: 's3q2', label: 'Column', accept: ['1'], target: '1', marks: 2, answer: <>One outer electron: column 1.</> }] },
                { prompt: <>Why do elements in the same column have similar properties?</>, fields: [{ id: 's3q3', label: 'Reason', accept: ['same number of outer electrons', 'outer electrons'], marks: 3, answer: <>Because they have the same number of outer electrons, and those decide the chemical behaviour.</> }] },
            ],
        },
    ],
};

export const c2Exam = { ar, fr, en };
