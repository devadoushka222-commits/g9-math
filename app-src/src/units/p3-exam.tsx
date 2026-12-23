import React from 'react';
import { F } from '../lesson';
import { Exam } from '../exam';

/* Physics unit 3, a school-style mini exam: three exercises, 20 marks, 30 minutes. */

const ar: Exam = {
    title: 'امتحان صغير — توتر الشبكة',
    fact: 'فيزياء · الفصل 3 · توتر الشبكة',
    duration: '30 دقيقة',
    total: 20,
    intro: 'ثلاثة تمارين كما في ورقة المدرسة، ولكل سؤال علامة. أجب عن كل الأسئلة ثم اضغط «صحّح الامتحان» لترى علامتك والإجابات النموذجية. لا توجد مساعدة ولا تصحيح فوري هنا.',
    sections: [
        {
            n: 1, title: 'التمرين الأول', marks: 6, lead: 'أجب عن الأسئلة الأربعة (1.5 علامة لكل سؤال).',
            questions: [
                { prompt: <>ما القيمة المنتجة لتوتر الشبكة في لبنان بالفولط؟</>, fields: [{ id: 's1q1', label: 'التوتر', accept: ['220'], target: '220', marks: 1.5, answer: <><F>220 V</F>، وتواتره <F>50 Hz</F>.</> }] },
                { prompt: <>ما تواتر توتر الشبكة في لبنان بالهرتز؟</>, fields: [{ id: 's1q2', label: 'التواتر', accept: ['50'], target: '50', marks: 1.5, answer: <><F>50 Hz</F>، لأن <F>f = 1/0,02 = 50 Hz</F>.</> }] },
                { prompt: <>مصباح مقاومته <F>1100 Ω</F> موصول على <F>220 V</F>. ما شدة التيار فيه بالأمبير؟</>, fields: [{ id: 's1q3', label: 'الشدة', accept: ['0.2', '0,2'], target: '0.2', marks: 1.5, answer: <><F>I = 220/1100 = 0,2 A</F>.</> }] },
                { prompt: <>أي سلك في مأخذ التيار يحمي الشخص من التكهرب عند عطل في جهاز معدني؟</>, fields: [{ id: 's1q4', label: 'السلك', accept: ['الارض', 'الارضي', 'سلك الارض', 'الأرض'], marks: 1.5, answer: <>سلك الأرض: يوصل الهيكل بالأرض فيسير التيار المتسرب إليها ويقطع القاطع.</> }] },
            ],
        },
        {
            n: 2, title: 'التمرين الثاني', marks: 7, lead: 'أجهزة موصولة على <F>220 V</F>. أكمل شدة التيار (علامة لكل خانة)، ثم أجب عن السؤالين.',
            table: {
                head: ['القدرة P (W)', 'شدة التيار I (A)'],
                rows: [
                    ['1100', { id: 's2r1', label: 'شدة 1100', accept: ['5'], target: '5', marks: 1, answer: <><F>I = 1100/220 = 5 A</F>.</> }],
                    ['2200', { id: 's2r2', label: 'شدة 2200', accept: ['10'], target: '10', marks: 1, answer: <><F>I = 2200/220 = 10 A</F>.</> }],
                    ['440', { id: 's2r3', label: 'شدة 440', accept: ['2'], target: '2', marks: 1, answer: <><F>I = 440/220 = 2 A</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>جهاز يمر فيه تيار <F>0,5 A</F> على <F>220 V</F>. ما قدرته بالواط؟</>, fields: [{ id: 's2q1', label: 'القدرة', accept: ['110'], target: '110', marks: 2, answer: <><F>P = 220 × 0,5 = 110 W</F>.</> }] },
                { prompt: <>أي الجهازين <F>1100 W</F> أم <F>2200 W</F> يحتاج مصهراً أكبر؟</>, fields: [{ id: 's2q2', label: 'الجواب', accept: ['2200', 'الثاني'], target: '2200', marks: 2, answer: <><F>2200 W</F>، لأن شدته <F>10 A</F> أكبر من <F>5 A</F>.</> }] },
            ],
        },
        {
            n: 3, title: 'التمرين الثالث', marks: 7, lead: 'أجب عن الأسئلة الثلاثة.',
            questions: [
                { prompt: <>مصباح قدرته <F>60 W</F> موصول على <F>220 V</F>. ما شدة التيار فيه بالأمبير (قرّب إلى جزء من مئة)؟</>, fields: [{ id: 's3q1', label: 'الشدة', accept: ['0.27', '0,27', '0.273', '0,273'], target: '0.27', marks: 2, answer: <><F>I = P ÷ U = 60 ÷ 220 ≈ 0,27 A</F>.</> }] },
                { prompt: <>جهاز يمر فيه تيار <F>2 A</F> على توتر <F>220 V</F>. ما قدرته بالواط؟</>, fields: [{ id: 's3q2', label: 'القدرة', accept: ['440'], target: '440', marks: 2, answer: <><F>P = U × I = 220 × 2 = 440 W</F>.</> }] },
                { prompt: <>ما وظيفة سلك الأرض في مأخذ التيار؟</>, fields: [{ id: 's3q3', label: 'الوظيفة', accept: ['الحماية', 'يحمي', 'حماية الشخص', 'التكهرب'], marks: 3, answer: <>يحمي الشخص: يوصل هيكل الجهاز بالأرض، فإذا لمس الطور سار التيار المتسرب إلى الأرض وقطع القاطع التفاضلي.</> }] },
            ],
        },
    ],
};

const fr: Exam = {
    title: 'Petit examen — La tension du secteur',
    fact: 'Physique · Chapitre 3 · La tension du secteur',
    duration: '30 minutes',
    total: 20,
    intro: 'Trois exercices comme sur une copie de classe, avec des points par question. Répondez à tout, puis appuyez sur « Corriger l’examen » pour voir votre note et le corrigé. Ici, pas d’indice et pas de correction au fur et à mesure.',
    sections: [
        {
            n: 1, title: 'Exercice 1', marks: 6, lead: 'Répondez aux quatre questions (1,5 point par question).',
            questions: [
                { prompt: <>Quelle est la valeur efficace de la tension du secteur au Liban ?</>, fields: [{ id: 's1q1', label: 'Tension', accept: ['220'], target: '220', marks: 1.5, answer: <><F>220 V</F>, pour une fréquence de <F>50 Hz</F>.</> }] },
                { prompt: <>Quelle est la fréquence du secteur au Liban, en hertz ?</>, fields: [{ id: 's1q2', label: 'Fréquence', accept: ['50'], target: '50', marks: 1.5, answer: <><F>50 Hz</F>, car <F>f = 1/0,02 = 50 Hz</F>.</> }] },
                { prompt: <>Une lampe de résistance <F>1100 Ω</F> est branchée sous <F>220 V</F>. Quelle est l’intensité, en ampères ?</>, fields: [{ id: 's1q3', label: 'Intensité', accept: ['0.2', '0,2'], target: '0.2', marks: 1.5, answer: <><F>I = 220/1100 = 0,2 A</F>.</> }] },
                { prompt: <>Quel fil de la prise protège la personne en cas de défaut sur un appareil métallique ?</>, fields: [{ id: 's1q4', label: 'Fil', accept: ['terre', 'fil de terre', 'la terre'], marks: 1.5, answer: <>Le fil de terre : il relie le boîtier à la terre, le courant de fuite s’écoule et le disjoncteur coupe.</> }] },
            ],
        },
        {
            n: 2, title: 'Exercice 2', marks: 7, lead: 'Des appareils sont branchés sous <F>220 V</F>. Complétez l’intensité (1 point par case), puis répondez aux deux questions.',
            table: {
                head: ['Puissance P (W)', 'Intensité I (A)'],
                rows: [
                    ['1100', { id: 's2r1', label: 'I pour 1100', accept: ['5'], target: '5', marks: 1, answer: <><F>I = 1100/220 = 5 A</F>.</> }],
                    ['2200', { id: 's2r2', label: 'I pour 2200', accept: ['10'], target: '10', marks: 1, answer: <><F>I = 2200/220 = 10 A</F>.</> }],
                    ['440', { id: 's2r3', label: 'I pour 440', accept: ['2'], target: '2', marks: 1, answer: <><F>I = 440/220 = 2 A</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>Un appareil traversé par <F>0,5 A</F> sous <F>220 V</F>. Quelle est sa puissance en watts ?</>, fields: [{ id: 's2q1', label: 'Puissance', accept: ['110'], target: '110', marks: 2, answer: <><F>P = 220 × 0,5 = 110 W</F>.</> }] },
                { prompt: <>Lequel demande un fusible plus gros : <F>1100 W</F> ou <F>2200 W</F> ?</>, fields: [{ id: 's2q2', label: 'Réponse', accept: ['2200', 'le deuxieme', 'deuxieme'], target: '2200', marks: 2, answer: <><F>2200 W</F>, car son intensité <F>10 A</F> dépasse <F>5 A</F>.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercice 3', marks: 7, lead: 'Répondez aux trois questions.',
            questions: [
                { prompt: <>Une lampe de <F>60 W</F> branchée sur <F>220 V</F>. Quelle est l’intensité du courant, arrondie au centième ?</>, fields: [{ id: 's3q1', label: 'Intensité', accept: ['0.27', '0,27', '0.273', '0,273'], target: '0.27', marks: 2, answer: <><F>I = P ÷ U = 60 ÷ 220 ≈ 0,27 A</F>.</> }] },
                { prompt: <>Un appareil traversé par <F>2 A</F> sous <F>220 V</F>. Quelle est sa puissance en watts ?</>, fields: [{ id: 's3q2', label: 'Puissance', accept: ['440'], target: '440', marks: 2, answer: <><F>P = U × I = 220 × 2 = 440 W</F>.</> }] },
                { prompt: <>Quel est le rôle du fil de terre dans la prise ?</>, fields: [{ id: 's3q3', label: 'Rôle', accept: ['protection', 'proteger', 'securite'], marks: 3, answer: <>Protéger la personne : il relie le boîtier métallique à la terre, et si le fil de phase le touche, le courant de fuite s’écoule et le disjoncteur différentiel coupe.</> }] },
            ],
        },
    ],
};

const en: Exam = {
    title: 'Small exam — The mains voltage',
    fact: 'Physics · Chapter 3 · The mains voltage',
    duration: '30 minutes',
    total: 20,
    intro: 'Three exercises the way a school paper sets them, with marks on every question. Answer everything, then press “Mark the exam” to see your score and the model answers. There are no hints and no checking as you go here.',
    sections: [
        {
            n: 1, title: 'Exercise 1', marks: 6, lead: 'Answer the four questions (1.5 marks each).',
            questions: [
                { prompt: <>What is the effective value of the mains voltage in Lebanon?</>, fields: [{ id: 's1q1', label: 'Voltage', accept: ['220'], target: '220', marks: 1.5, answer: <><F>220 V</F>, at a frequency of <F>50 Hz</F>.</> }] },
                { prompt: <>What is the mains frequency in Lebanon, in hertz?</>, fields: [{ id: 's1q2', label: 'Frequency', accept: ['50'], target: '50', marks: 1.5, answer: <><F>50 Hz</F>, because <F>f = 1/0.02 = 50 Hz</F>.</> }] },
                { prompt: <>A lamp of resistance <F>1100 Ω</F> is connected to <F>220 V</F>. What is the current, in amperes?</>, fields: [{ id: 's1q3', label: 'Current', accept: ['0.2', '0,2'], target: '0.2', marks: 1.5, answer: <><F>I = 220/1100 = 0.2 A</F>.</> }] },
                { prompt: <>Which wire in the socket protects a person when a metal appliance develops a fault?</>, fields: [{ id: 's1q4', label: 'Wire', accept: ['earth', 'earth wire', 'ground'], marks: 1.5, answer: <>The earth wire: it links the metal case to earth, the leakage current flows away and the breaker trips.</> }] },
            ],
        },
        {
            n: 2, title: 'Exercise 2', marks: 7, lead: 'Appliances are connected to <F>220 V</F>. Complete the current column (1 mark per cell), then answer the two questions.',
            table: {
                head: ['Power P (W)', 'Current I (A)'],
                rows: [
                    ['1100', { id: 's2r1', label: 'I for 1100', accept: ['5'], target: '5', marks: 1, answer: <><F>I = 1100/220 = 5 A</F>.</> }],
                    ['2200', { id: 's2r2', label: 'I for 2200', accept: ['10'], target: '10', marks: 1, answer: <><F>I = 2200/220 = 10 A</F>.</> }],
                    ['440', { id: 's2r3', label: 'I for 440', accept: ['2'], target: '2', marks: 1, answer: <><F>I = 440/220 = 2 A</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>An appliance draws <F>0.5 A</F> at <F>220 V</F>. What is its power in watts?</>, fields: [{ id: 's2q1', label: 'Power', accept: ['110'], target: '110', marks: 2, answer: <><F>P = 220 × 0.5 = 110 W</F>.</> }] },
                { prompt: <>Which appliance needs the larger fuse: <F>1100 W</F> or <F>2200 W</F>?</>, fields: [{ id: 's2q2', label: 'Answer', accept: ['2200', 'the second', 'second'], target: '2200', marks: 2, answer: <><F>2200 W</F>, because its current <F>10 A</F> is greater than <F>5 A</F>.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercise 3', marks: 7, lead: 'Answer the three questions.',
            questions: [
                { prompt: <>A <F>60 W</F> lamp on <F>220 V</F>. What current flows, to the nearest hundredth?</>, fields: [{ id: 's3q1', label: 'Current', accept: ['0.27', '0,27', '0.273', '0,273'], target: '0.27', marks: 2, answer: <><F>I = P ÷ U = 60 ÷ 220 ≈ 0,27 A</F>.</> }] },
                { prompt: <>An appliance carrying <F>2 A</F> at <F>220 V</F>. What is its power in watts?</>, fields: [{ id: 's3q2', label: 'Power', accept: ['440'], target: '440', marks: 2, answer: <><F>P = U × I = 220 × 2 = 440 W</F>.</> }] },
                { prompt: <>What is the job of the earth wire in the socket?</>, fields: [{ id: 's3q3', label: 'Job', accept: ['protection', 'protect', 'safety'], marks: 3, answer: <>To protect the person: it links the metal case to earth, so a live fault sends the leakage current away and the residual-current breaker trips.</> }] },
            ],
        },
    ],
};

export const p3Exam = { ar, fr, en };
