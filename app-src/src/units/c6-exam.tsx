import React from 'react';
import { F } from '../lesson';
import { Exam } from '../exam';

/* Chemistry unit 6, a school-style mini exam: three exercises, 20 marks, 30 minutes. */

const ar: Exam = {
    title: 'امتحان صغير — الكيمياء والبيئة',
    fact: 'كيمياء · الوحدة 6 · الكيمياء والبيئة',
    duration: '30 دقيقة',
    total: 20,
    intro: 'ثلاثة تمارين كما في ورقة المدرسة، ولكل سؤال علامة. أجب عن كل الأسئلة ثم اضغط «صحّح الامتحان» لترى علامتك والإجابات النموذجية. لا توجد مساعدة ولا تصحيح فوري هنا.',
    sections: [
        {
            n: 1, title: 'التمرين الأول', marks: 6, lead: 'أجب عن الأسئلة الأربعة (1.5 علامة لكل سؤال).',
            questions: [
                { prompt: <>أي غاز ناتج عن احتراق الوقود الأحفوري هو الأهم في الاحتباس الحراري؟</>, fields: [{ id: 's1q1', label: 'الغاز', accept: ['co2', 'ثاني أكسيد الكربون', 'ثاني اكسيد الكربون'], marks: 1.5, answer: <><F>CO2</F>، ثاني أكسيد الكربون.</> }] },
                { prompt: <>أي غازين مسؤولان أساساً عن المطر الحمضي؟ اكتب أحدهما.</>, fields: [{ id: 's1q2', label: 'الغاز', accept: ['so2', 'nox', 'ثاني أكسيد الكبريت', 'أكاسيد الآزوت'], marks: 1.5, answer: <><F>SO2</F> و <F>NOx</F>، فهما يتحولان في الجو إلى أحماض.</> }] },
                { prompt: <>أي غاز سام ينتج عن الاحتراق غير التام؟</>, fields: [{ id: 's1q3', label: 'الغاز', accept: ['co', 'أحادي أكسيد الكربون', 'احادي اكسيد الكربون'], marks: 1.5, answer: <><F>CO</F>، أحادي أكسيد الكربون.</> }] },
                { prompt: <>من ماذا تحمي طبقة الأوزون الكائنات الحية؟</>, fields: [{ id: 's1q4', label: 'الحماية', accept: ['الأشعة فوق البنفسجية', 'الاشعة فوق البنفسجية', 'فوق البنفسجية', 'uv'], marks: 1.5, answer: <>من الأشعة فوق البنفسجية الضارة.</> }] },
            ],
        },
        {
            n: 2, title: 'التمرين الثاني', marks: 7, lead: 'أكمل الأثر في الجدول (علامة لكل خانة)، ثم أجب عن السؤالين.',
            table: {
                head: ['الملوث', 'أثره'],
                rows: [
                    ['CO2', { id: 's2r1', label: 'أثر CO2', accept: ['الاحتباس الحراري', 'احتباس حراري', 'الاحتباس'], marks: 1, answer: <>الاحتباس الحراري.</> }],
                    ['SO2', { id: 's2r2', label: 'أثر SO2', accept: ['المطر الحمضي', 'مطر حمضي'], marks: 1, answer: <>المطر الحمضي.</> }],
                    ['CO', { id: 's2r3', label: 'أثر CO', accept: ['التسمم', 'تسمم', 'سام'], marks: 1, answer: <>التسمم، لأنه يرتبط بالهيموغلوبين في الدم.</> }],
                ],
            },
            questions: [
                { prompt: <>أي طبقة تحمي الأرض من الأشعة فوق البنفسجية؟</>, fields: [{ id: 's2q1', label: 'الطبقة', accept: ['الأوزون', 'الاوزون', 'ozone'], marks: 2, answer: <>طبقة الأوزون في الجو العلوي.</> }] },
                { prompt: <>أي ممارسة تُقلّل التلوث: حرق النفايات أم فرز النفايات وإعادة تدويرها؟</>, fields: [{ id: 's2q2', label: 'الممارسة', accept: ['فرز النفايات وإعادة تدويرها', 'إعادة التدوير', 'اعادة التدوير'], marks: 2, answer: <>فرز النفايات وإعادة تدويرها، فحرقها يزيد الملوثات.</> }] },
            ],
        },
        {
            n: 3, title: 'التمرين الثالث', marks: 7, lead: 'أجب عن الأسئلة الثلاثة.',
            questions: [
                { prompt: <>لماذا يُعدّ أحادي أكسيد الكربون <F>CO</F> خطيراً مع أنه عديم اللون والرائحة؟</>, fields: [{ id: 's3q1', label: 'السبب', accept: ['يرتبط بالهيموغلوبين', 'يمنع الأكسجين', 'سام'], marks: 2, answer: <>لأنه يرتبط بالهيموغلوبين في الدم مكان الأكسجين، فيمنع وصول الأكسجين إلى الأعضاء.</> }] },
                { prompt: <>ما أثر المطر الحمضي على الأبنية والتربة؟</>, fields: [{ id: 's3q2', label: 'الأثر', accept: ['يتلفها', 'تآكل', 'يضرها', 'تلف'], marks: 2, answer: <>يتلف الأبنية الحجرية والمعدنية ويحمّض التربة فيضرّ النبات.</> }] },
                { prompt: <>اذكر إجراءً واحداً يقلّل انبعاث <F>CO2</F>.</>, fields: [{ id: 's3q3', label: 'الإجراء', accept: ['الطاقة المتجددة', 'تقليل الوقود الأحفوري', 'ترشيد الطاقة', 'النقل العام'], marks: 3, answer: <>استعمال الطاقة المتجددة وترشيد الاستهلاك وتقليل الاعتماد على الوقود الأحفوري.</> }] },
            ],
        },
    ],
};

const fr: Exam = {
    title: 'Petit examen — Chimie et environnement',
    fact: 'Chimie · Unité 6 · Chimie et environnement',
    duration: '30 minutes',
    total: 20,
    intro: 'Trois exercices comme sur une copie de classe, avec des points par question. Répondez à tout, puis appuyez sur « Corriger l’examen » pour voir votre note et le corrigé. Ici, pas d’indice et pas de correction au fur et à mesure.',
    sections: [
        {
            n: 1, title: 'Exercice 1', marks: 6, lead: 'Répondez aux quatre questions (1,5 point par question).',
            questions: [
                { prompt: <>Quel gaz issu de la combustion des énergies fossiles est le plus responsable de l’effet de serre ?</>, fields: [{ id: 's1q1', label: 'Gaz', accept: ['co2', 'dioxyde de carbone'], marks: 1.5, answer: <><F>CO2</F>, le dioxyde de carbone.</> }] },
                { prompt: <>Quels deux gaz causent surtout les pluies acides ? Citez-en un.</>, fields: [{ id: 's1q2', label: 'Gaz', accept: ['so2', 'nox', 'dioxyde de soufre'], marks: 1.5, answer: <><F>SO2</F> et <F>NOx</F>, qui se transforment en acides dans l’air.</> }] },
                { prompt: <>Quel gaz toxique produit une combustion incomplète ?</>, fields: [{ id: 's1q3', label: 'Gaz', accept: ['co', 'monoxyde de carbone'], marks: 1.5, answer: <><F>CO</F>, le monoxyde de carbone.</> }] },
                { prompt: <>Contre quoi la couche d’ozone protège-t-elle les êtres vivants ?</>, fields: [{ id: 's1q4', label: 'Protection', accept: ['rayons ultraviolets', 'ultraviolets', 'uv'], marks: 1.5, answer: <>Contre les rayons ultraviolets nocifs.</> }] },
            ],
        },
        {
            n: 2, title: 'Exercice 2', marks: 7, lead: 'Complétez l’effet de chaque polluant (1 point par case), puis répondez aux deux questions.',
            table: {
                head: ['Polluant', 'Effet'],
                rows: [
                    ['CO2', { id: 's2r1', label: 'effet CO2', accept: ['effet de serre', 'rechauffement'], marks: 1, answer: <>L’effet de serre.</> }],
                    ['SO2', { id: 's2r2', label: 'effet SO2', accept: ['pluies acides', 'pluie acide'], marks: 1, answer: <>Les pluies acides.</> }],
                    ['CO', { id: 's2r3', label: 'effet CO', accept: ['intoxication', 'toxique', 'empoisonnement'], marks: 1, answer: <>L’intoxication : il se fixe sur l’hémoglobine du sang.</> }],
                ],
            },
            questions: [
                { prompt: <>Quelle couche protège la Terre des rayons ultraviolets ?</>, fields: [{ id: 's2q1', label: 'Couche', accept: ['ozone', 'la couche dozone'], marks: 2, answer: <>La couche d’ozone, dans la haute atmosphère.</> }] },
                { prompt: <>Quelle pratique réduit la pollution : brûler les déchets ou les trier et les recycler ?</>, fields: [{ id: 's2q2', label: 'Pratique', accept: ['trier et recycler', 'recyclage', 'tri'], marks: 2, answer: <>Trier et recycler : les brûler ajoute des polluants.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercice 3', marks: 7, lead: 'Répondez aux trois questions.',
            questions: [
                { prompt: <>Pourquoi le monoxyde de carbone <F>CO</F> est-il dangereux bien qu’il soit incolore et inodore ?</>, fields: [{ id: 's3q1', label: 'Raison', accept: ['se fixe sur lhemoglobine', 'empeche loxygene', 'toxique'], marks: 2, answer: <>Il se fixe sur l’hémoglobine du sang à la place de l’oxygène et prive les organes d’oxygène.</> }] },
                { prompt: <>Quel est l’effet des pluies acides sur les bâtiments et les sols ?</>, fields: [{ id: 's3q2', label: 'Effet', accept: ['degradation', 'corrosion', 'abime', 'acidifie'], marks: 2, answer: <>Elles dégradent les pierres et les métaux et acidifient les sols, ce qui abîme les plantes.</> }] },
                { prompt: <>Citez une mesure qui réduit les rejets de <F>CO2</F>.</>, fields: [{ id: 's3q3', label: 'Mesure', accept: ['energies renouvelables', 'reduire les energies fossiles', 'economiser lenergie', 'transports en commun'], marks: 3, answer: <>Utiliser les énergies renouvelables, économiser l’énergie et réduire les énergies fossiles.</> }] },
            ],
        },
    ],
};

const en: Exam = {
    title: 'Small exam — Chemistry and the environment',
    fact: 'Chemistry · Unit 6 · Chemistry and the environment',
    duration: '30 minutes',
    total: 20,
    intro: 'Three exercises the way a school paper sets them, with marks on every question. Answer everything, then press “Mark the exam” to see your score and the model answers. There are no hints and no checking as you go here.',
    sections: [
        {
            n: 1, title: 'Exercise 1', marks: 6, lead: 'Answer the four questions (1.5 marks each).',
            questions: [
                { prompt: <>Which gas from burning fossil fuels is the main cause of the greenhouse effect?</>, fields: [{ id: 's1q1', label: 'Gas', accept: ['co2', 'carbon dioxide'], marks: 1.5, answer: <><F>CO2</F>, carbon dioxide.</> }] },
                { prompt: <>Which two gases mainly cause acid rain? Name one.</>, fields: [{ id: 's1q2', label: 'Gas', accept: ['so2', 'nox', 'sulphur dioxide', 'sulfur dioxide'], marks: 1.5, answer: <><F>SO2</F> and <F>NOx</F>, which turn into acids in the air.</> }] },
                { prompt: <>Which toxic gas comes from incomplete combustion?</>, fields: [{ id: 's1q3', label: 'Gas', accept: ['co', 'carbon monoxide'], marks: 1.5, answer: <><F>CO</F>, carbon monoxide.</> }] },
                { prompt: <>What does the ozone layer protect living things from?</>, fields: [{ id: 's1q4', label: 'Protection', accept: ['ultraviolet', 'uv', 'ultraviolet rays'], marks: 1.5, answer: <>From harmful ultraviolet rays.</> }] },
            ],
        },
        {
            n: 2, title: 'Exercise 2', marks: 7, lead: 'Complete the effect of each pollutant (1 mark per cell), then answer the two questions.',
            table: {
                head: ['Pollutant', 'Effect'],
                rows: [
                    ['CO2', { id: 's2r1', label: 'effect CO2', accept: ['greenhouse effect', 'global warming'], marks: 1, answer: <>The greenhouse effect.</> }],
                    ['SO2', { id: 's2r2', label: 'effect SO2', accept: ['acid rain', 'acid rains'], marks: 1, answer: <>Acid rain.</> }],
                    ['CO', { id: 's2r3', label: 'effect CO', accept: ['poisoning', 'toxic'], marks: 1, answer: <>Poisoning: it binds to haemoglobin in the blood.</> }],
                ],
            },
            questions: [
                { prompt: <>Which layer protects the Earth from ultraviolet rays?</>, fields: [{ id: 's2q1', label: 'Layer', accept: ['ozone', 'ozone layer'], marks: 2, answer: <>The ozone layer, high in the atmosphere.</> }] },
                { prompt: <>Which practice reduces pollution: burning waste or sorting and recycling it?</>, fields: [{ id: 's2q2', label: 'Practice', accept: ['sorting and recycling', 'recycling', 'sorting'], marks: 2, answer: <>Sorting and recycling: burning adds pollutants.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercise 3', marks: 7, lead: 'Answer the three questions.',
            questions: [
                { prompt: <>Why is carbon monoxide <F>CO</F> dangerous although it is colourless and odourless?</>, fields: [{ id: 's3q1', label: 'Reason', accept: ['binds to haemoglobin', 'blocks oxygen', 'toxic'], marks: 2, answer: <>It binds to haemoglobin in the blood instead of oxygen, starving the organs of oxygen.</> }] },
                { prompt: <>What do acid rains do to buildings and soil?</>, fields: [{ id: 's3q2', label: 'Effect', accept: ['damage', 'corrosion', 'acidify'], marks: 2, answer: <>They damage stone and metal and acidify the soil, which harms plants.</> }] },
                { prompt: <>Give one measure that reduces <F>CO2</F> emissions.</>, fields: [{ id: 's3q3', label: 'Measure', accept: ['renewable energy', 'less fossil fuel', 'save energy', 'public transport'], marks: 3, answer: <>Use renewable energy, save energy and cut down on fossil fuels.</> }] },
            ],
        },
    ],
};

export const c6Exam = { ar, fr, en };
