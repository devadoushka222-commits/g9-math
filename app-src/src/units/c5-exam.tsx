import React from 'react';
import { F } from '../lesson';
import { Exam } from '../exam';

/* Chemistry unit 5, a school-style mini exam: three exercises, 20 marks, 30 minutes. */

const ar: Exam = {
    title: 'امتحان صغير — الهيدروكربونات الأليفاتية',
    fact: 'كيمياء · الوحدة 5 · الهيدروكربونات الأليفاتية',
    duration: '30 دقيقة',
    total: 20,
    intro: 'ثلاثة تمارين كما في ورقة المدرسة، ولكل سؤال علامة. أجب عن كل الأسئلة ثم اضغط «صحّح الامتحان» لترى علامتك والإجابات النموذجية. لا توجد مساعدة ولا تصحيح فوري هنا.',
    sections: [
        {
            n: 1, title: 'التمرين الأول', marks: 6, lead: 'أجب عن الأسئلة الأربعة (1.5 علامة لكل سؤال).',
            questions: [
                { prompt: <>ألكان فيه <F>4</F> ذرات كربون. كم ذرة هيدروجين فيه؟</>, fields: [{ id: 's1q1', label: 'الهيدروجين', accept: ['10', 'عشرة'], target: '10', marks: 1.5, answer: <><F>C4H10</F>، لأن الألكان <F>CnH2n+2</F>.</> }] },
                { prompt: <>ألكين فيه <F>3</F> ذرات كربون. كم ذرة هيدروجين فيه؟</>, fields: [{ id: 's1q2', label: 'الهيدروجين', accept: ['6', 'ستة'], target: '6', marks: 1.5, answer: <><F>C3H6</F>، لأن الألكين <F>CnH2n</F>.</> }] },
                { prompt: <>كم جزيء أكسجين <F>O2</F> يلزم للاحتراق التام لجزيء ميثان <F>CH4</F>؟</>, fields: [{ id: 's1q3', label: 'الأكسجين', accept: ['2', 'اثنان'], target: '2', marks: 1.5, answer: <><F>CH4 + 2O2 → CO2 + 2H2O</F>، فجزيئان من الأكسجين.</> }] },
                { prompt: <>ألكان فيه <F>5</F> ذرات كربون. كم ذرة هيدروجين فيه؟</>, fields: [{ id: 's1q4', label: 'الهيدروجين', accept: ['12', 'اثنا عشر'], target: '12', marks: 1.5, answer: <><F>C5H12</F>، أي <F>2 × 5 + 2 = 12</F>.</> }] },
            ],
        },
        {
            n: 2, title: 'التمرين الثاني', marks: 7, lead: 'أكمل عدد ذرات الهيدروجين في كل ألكان (علامة لكل خانة)، ثم أجب عن السؤالين.',
            table: {
                head: ['الألكان', 'عدد ذرات H'],
                rows: [
                    ['C2H6', { id: 's2r1', label: 'صف 1', accept: ['6'], target: '6', marks: 1, answer: <><F>2 × 2 + 2 = 6</F>.</> }],
                    ['C3H8', { id: 's2r2', label: 'صف 2', accept: ['8'], target: '8', marks: 1, answer: <><F>2 × 3 + 2 = 8</F>.</> }],
                    ['C4H10', { id: 's2r3', label: 'صف 3', accept: ['10'], target: '10', marks: 1, answer: <><F>2 × 4 + 2 = 10</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>الاحتراق التام لجزيء إيثان <F>C2H6</F>: كم جزيء <F>CO2</F> ينتج؟</>, fields: [{ id: 's2q1', label: 'CO2', accept: ['2', 'اثنان'], target: '2', marks: 2, answer: <>جزيئان، لأن كل ذرة كربون تعطي جزيء <F>CO2</F>.</> }] },
                { prompt: <>ما الصيغة العامة للألكانات؟ اكتب الجزء الثاني بعد <F>Cn</F>.</>, fields: [{ id: 's2q2', label: 'الصيغة', accept: ['h2n+2', '2n+2'], marks: 2, answer: <><F>CnH2n+2</F>، أي هيدروجين <F>2n + 2</F>.</> }] },
            ],
        },
        {
            n: 3, title: 'التمرين الثالث', marks: 7, lead: 'أجب عن الأسئلة الثلاثة.',
            questions: [
                { prompt: <>ألكين فيه <F>4</F> ذرات كربون. كم ذرة هيدروجين فيه؟</>, fields: [{ id: 's3q1', label: 'الهيدروجين', accept: ['8'], target: '8', marks: 2, answer: <><F>C4H8</F>، أي <F>2 × 4 = 8</F>.</> }] },
                { prompt: <>الاحتراق التام لجزيء ميثان <F>CH4</F>: كم جزيء ماء ينتج؟</>, fields: [{ id: 's3q2', label: 'الماء', accept: ['2'], target: '2', marks: 2, answer: <><F>CH4 + 2O2 → CO2 + 2H2O</F>، فجزيئا ماء.</> }] },
                { prompt: <>لماذا يُعدّ الألكين غير مشبع؟</>, fields: [{ id: 's3q3', label: 'السبب', accept: ['لأنه يحتوي رابطة مزدوجة', 'رابطة مزدوجة', 'الرابطة المزدوجة'], marks: 3, answer: <>لأن فيه رابطة مزدوجة بين ذرتي كربون، فيمكنه كسب ذرات إضافية.</> }] },
            ],
        },
    ],
};

const fr: Exam = {
    title: 'Petit examen — Hydrocarbures aliphatiques',
    fact: 'Chimie · Unité 5 · Hydrocarbures aliphatiques',
    duration: '30 minutes',
    total: 20,
    intro: 'Trois exercices comme sur une copie de classe, avec des points par question. Répondez à tout, puis appuyez sur « Corriger l’examen » pour voir votre note et le corrigé. Ici, pas d’indice et pas de correction au fur et à mesure.',
    sections: [
        {
            n: 1, title: 'Exercice 1', marks: 6, lead: 'Répondez aux quatre questions (1,5 point par question).',
            questions: [
                { prompt: <>Un alcane a <F>4</F> atomes de carbone. Combien d’atomes d’hydrogène ?</>, fields: [{ id: 's1q1', label: 'Hydrogène', accept: ['10', 'dix'], target: '10', marks: 1.5, answer: <><F>C4H10</F>, car un alcane est <F>CnH2n+2</F>.</> }] },
                { prompt: <>Un alcène a <F>3</F> atomes de carbone. Combien d’atomes d’hydrogène ?</>, fields: [{ id: 's1q2', label: 'Hydrogène', accept: ['6', 'six'], target: '6', marks: 1.5, answer: <><F>C3H6</F>, car un alcène est <F>CnH2n</F>.</> }] },
                { prompt: <>Combien de molécules de <F>O2</F> faut-il pour la combustion complète d’une molécule de méthane <F>CH4</F> ?</>, fields: [{ id: 's1q3', label: 'O2', accept: ['2', 'deux'], target: '2', marks: 1.5, answer: <><F>CH4 + 2O2 → CO2 + 2H2O</F> : deux molécules.</> }] },
                { prompt: <>Un alcane a <F>5</F> atomes de carbone. Combien d’atomes d’hydrogène ?</>, fields: [{ id: 's1q4', label: 'Hydrogène', accept: ['12', 'douze'], target: '12', marks: 1.5, answer: <><F>C5H12</F>, soit <F>2 × 5 + 2 = 12</F>.</> }] },
            ],
        },
        {
            n: 2, title: 'Exercice 2', marks: 7, lead: 'Complétez le nombre d’atomes d’hydrogène (1 point par case), puis répondez aux deux questions.',
            table: {
                head: ['Alcane', 'Nombre de H'],
                rows: [
                    ['C2H6', { id: 's2r1', label: 'ligne 1', accept: ['6'], target: '6', marks: 1, answer: <><F>2 × 2 + 2 = 6</F>.</> }],
                    ['C3H8', { id: 's2r2', label: 'ligne 2', accept: ['8'], target: '8', marks: 1, answer: <><F>2 × 3 + 2 = 8</F>.</> }],
                    ['C4H10', { id: 's2r3', label: 'ligne 3', accept: ['10'], target: '10', marks: 1, answer: <><F>2 × 4 + 2 = 10</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>Combustion complète d’une molécule d’éthane <F>C2H6</F> : combien de molécules de <F>CO2</F> ?</>, fields: [{ id: 's2q1', label: 'CO2', accept: ['2', 'deux'], target: '2', marks: 2, answer: <>Deux : chaque atome de carbone donne une molécule de <F>CO2</F>.</> }] },
                { prompt: <>Quelle est la formule générale des alcanes ? Donnez la partie après <F>Cn</F>.</>, fields: [{ id: 's2q2', label: 'Formule', accept: ['h2n+2', '2n+2'], marks: 2, answer: <><F>CnH2n+2</F>, soit <F>2n + 2</F> hydrogènes.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercice 3', marks: 7, lead: 'Répondez aux trois questions.',
            questions: [
                { prompt: <>Un alcène a <F>4</F> atomes de carbone. Combien d’atomes d’hydrogène ?</>, fields: [{ id: 's3q1', label: 'Hydrogène', accept: ['8'], target: '8', marks: 2, answer: <><F>C4H8</F>, soit <F>2 × 4 = 8</F>.</> }] },
                { prompt: <>Combustion complète d’une molécule de méthane <F>CH4</F> : combien de molécules d’eau ?</>, fields: [{ id: 's3q2', label: 'Eau', accept: ['2'], target: '2', marks: 2, answer: <><F>CH4 + 2O2 → CO2 + 2H2O</F> : deux molécules d’eau.</> }] },
                { prompt: <>Pourquoi un alcène est-il dit insaturé ?</>, fields: [{ id: 's3q3', label: 'Raison', accept: ['double liaison', 'liaison double'], marks: 3, answer: <>Parce qu’il contient une double liaison entre deux carbones et peut fixer des atomes supplémentaires.</> }] },
            ],
        },
    ],
};

const en: Exam = {
    title: 'Small exam — Aliphatic hydrocarbons',
    fact: 'Chemistry · Unit 5 · Aliphatic hydrocarbons',
    duration: '30 minutes',
    total: 20,
    intro: 'Three exercises the way a school paper sets them, with marks on every question. Answer everything, then press “Mark the exam” to see your score and the model answers. There are no hints and no checking as you go here.',
    sections: [
        {
            n: 1, title: 'Exercise 1', marks: 6, lead: 'Answer the four questions (1.5 marks each).',
            questions: [
                { prompt: <>An alkane has <F>4</F> carbon atoms. How many hydrogen atoms?</>, fields: [{ id: 's1q1', label: 'Hydrogen', accept: ['10', 'ten'], target: '10', marks: 1.5, answer: <><F>C4H10</F>, since an alkane is <F>CnH2n+2</F>.</> }] },
                { prompt: <>An alkene has <F>3</F> carbon atoms. How many hydrogen atoms?</>, fields: [{ id: 's1q2', label: 'Hydrogen', accept: ['6', 'six'], target: '6', marks: 1.5, answer: <><F>C3H6</F>, since an alkene is <F>CnH2n</F>.</> }] },
                { prompt: <>How many <F>O2</F> molecules are needed for the complete combustion of one methane molecule <F>CH4</F>?</>, fields: [{ id: 's1q3', label: 'O2', accept: ['2', 'two'], target: '2', marks: 1.5, answer: <><F>CH4 + 2O2 → CO2 + 2H2O</F>: two molecules.</> }] },
                { prompt: <>An alkane has <F>5</F> carbon atoms. How many hydrogen atoms?</>, fields: [{ id: 's1q4', label: 'Hydrogen', accept: ['12', 'twelve'], target: '12', marks: 1.5, answer: <><F>C5H12</F>, that is <F>2 × 5 + 2 = 12</F>.</> }] },
            ],
        },
        {
            n: 2, title: 'Exercise 2', marks: 7, lead: 'Complete the number of hydrogen atoms (1 mark per cell), then answer the two questions.',
            table: {
                head: ['Alkane', 'Number of H'],
                rows: [
                    ['C2H6', { id: 's2r1', label: 'row 1', accept: ['6'], target: '6', marks: 1, answer: <><F>2 × 2 + 2 = 6</F>.</> }],
                    ['C3H8', { id: 's2r2', label: 'row 2', accept: ['8'], target: '8', marks: 1, answer: <><F>2 × 3 + 2 = 8</F>.</> }],
                    ['C4H10', { id: 's2r3', label: 'row 3', accept: ['10'], target: '10', marks: 1, answer: <><F>2 × 4 + 2 = 10</F>.</> }],
                ],
            },
            questions: [
                { prompt: <>Complete combustion of one ethane molecule <F>C2H6</F>: how many <F>CO2</F> molecules?</>, fields: [{ id: 's2q1', label: 'CO2', accept: ['2', 'two'], target: '2', marks: 2, answer: <>Two: each carbon atom gives one <F>CO2</F> molecule.</> }] },
                { prompt: <>What is the general formula of alkanes? Give the part after <F>Cn</F>.</>, fields: [{ id: 's2q2', label: 'Formula', accept: ['h2n+2', '2n+2'], marks: 2, answer: <><F>CnH2n+2</F>, that is <F>2n + 2</F> hydrogens.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercise 3', marks: 7, lead: 'Answer the three questions.',
            questions: [
                { prompt: <>An alkene has <F>4</F> carbon atoms. How many hydrogen atoms?</>, fields: [{ id: 's3q1', label: 'Hydrogen', accept: ['8'], target: '8', marks: 2, answer: <><F>C4H8</F>, that is <F>2 × 4 = 8</F>.</> }] },
                { prompt: <>Complete combustion of one methane molecule <F>CH4</F>: how many water molecules?</>, fields: [{ id: 's3q2', label: 'Water', accept: ['2'], target: '2', marks: 2, answer: <><F>CH4 + 2O2 → CO2 + 2H2O</F>: two water molecules.</> }] },
                { prompt: <>Why is an alkene called unsaturated?</>, fields: [{ id: 's3q3', label: 'Reason', accept: ['double bond', 'it has a double bond'], marks: 3, answer: <>Because it contains a double bond between two carbons, so it can take on extra atoms.</> }] },
            ],
        },
    ],
};

export const c5Exam = { ar, fr, en };
