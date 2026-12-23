import React from 'react';
import { F } from '../lesson';
import { Exam } from '../exam';

/* Chemistry unit 4, a school-style mini exam: three exercises, 20 marks, 30 minutes. */

const ar: Exam = {
    title: 'امتحان صغير — الكيمياء الكهربائية',
    fact: 'كيمياء · الوحدة 4 · الكيمياء الكهربائية',
    duration: '30 دقيقة',
    total: 20,
    intro: 'ثلاثة تمارين كما في ورقة المدرسة، ولكل سؤال علامة. أجب عن كل الأسئلة ثم اضغط «صحّح الامتحان» لترى علامتك والإجابات النموذجية. لا توجد مساعدة ولا تصحيح فوري هنا.',
    sections: [
        {
            n: 1, title: 'التمرين الأول', marks: 6, lead: 'في خلية الزنك والنحاس. أجب عن الأسئلة الأربعة (1.5 علامة لكل سؤال).',
            questions: [
                { prompt: <>أي قطب يتأكسد في هذه الخلية؟</>, fields: [{ id: 's1q1', label: 'القطب', accept: ['الزنك', 'زنك', 'المصعد', 'zn'], marks: 1.5, answer: <>الزنك، لأنه يفقد إلكترونات فيتأكسد.</> }] },
                { prompt: <>كم إلكتروناً تفقد ذرة الزنك عندما تتأكسد إلى <F>Zn²⁺</F>؟</>, fields: [{ id: 's1q2', label: 'الإلكترونات', accept: ['2'], target: '2', marks: 1.5, answer: <>إلكترونان، لأن <F>Zn → Zn²⁺ + 2e⁻</F>.</> }] },
                { prompt: <>أين يحدث الإرجاع: عند المصعد أم عند المهبط؟</>, fields: [{ id: 's1q3', label: 'الموضع', accept: ['المهبط', 'الكاثود', 'عند المهبط'], marks: 1.5, answer: <>عند المهبط، حيث تكتسب شوارد النحاس الإلكترونات.</> }] },
                { prompt: <>في أي اتجاه تنتقل الإلكترونات في الدارة الخارجية؟</>, fields: [{ id: 's1q4', label: 'الاتجاه', accept: ['من الزنك إلى النحاس', 'من المصعد إلى المهبط', 'الزنك إلى النحاس'], marks: 1.5, answer: <>من الزنك (المصعد) إلى النحاس (المهبط).</> }] },
            ],
        },
        {
            n: 2, title: 'التمرين الثاني', marks: 7, lead: 'أكمل التعريف في الجدول (علامة لكل خانة)، ثم أجب عن السؤالين.',
            table: {
                head: ['المفهوم', 'التعريف'],
                rows: [
                    ['الأكسدة', { id: 's2r1', label: 'تعريف الأكسدة', accept: ['فقدان إلكترونات', 'فقدان الكترونات', 'فقدان'], marks: 1, answer: <>فقدان إلكترونات.</> }],
                    ['الإرجاع', { id: 's2r2', label: 'تعريف الإرجاع', accept: ['كسب إلكترونات', 'كسب الكترونات', 'كسب'], marks: 1, answer: <>كسب إلكترونات.</> }],
                    ['المصعد', { id: 's2r3', label: 'تعريف المصعد', accept: ['القطب الذي تتأكسد عنده', 'التأكسد', 'الأكسدة'], marks: 1, answer: <>القطب الذي تحدث عنده الأكسدة.</> }],
                ],
            },
            questions: [
                { prompt: <>عند أي قطب تحدث الأكسدة في الخلية الغلفانية؟</>, fields: [{ id: 's2q1', label: 'القطب', accept: ['المصعد', 'الأنود', 'الانود'], marks: 2, answer: <>عند المصعد.</> }] },
                { prompt: <>في خلية الزنك والنحاس، ما الشاردة التي تتكون عند المصعد؟</>, fields: [{ id: 's2q2', label: 'الشاردة', accept: ['zn2+', 'الزنك', 'zn²⁺'], marks: 2, answer: <><F>Zn²⁺</F>، لأن الزنك يفقد إلكترونين.</> }] },
            ],
        },
        {
            n: 3, title: 'التمرين الثالث', marks: 7, lead: 'أجب عن الأسئلة الثلاثة.',
            questions: [
                { prompt: <>ما الذي يحدث لشوارد النحاس عند المهبط في خلية الزنك والنحاس؟</>, fields: [{ id: 's3q1', label: 'الشاردة', accept: ['تكتسب إلكترونات', 'تتحول إلى نحاس', 'نحاس معدني', 'cu', 'النحاس', 'cu2+'], marks: 2, answer: <>شوارد النحاس <F>Cu²⁺</F> تكتسب إلكترونات وتتحول إلى نحاس معدني.</> }] },
                { prompt: <>كم إلكتروناً تكتسب شاردة النحاس <F>Cu²⁺</F> لتصبح ذرة نحاس؟</>, fields: [{ id: 's3q2', label: 'الإلكترونات', accept: ['2'], target: '2', marks: 2, answer: <>إلكترونان: <F>Cu²⁺ + 2e⁻ → Cu</F>.</> }] },
                { prompt: <>لماذا يحدث التفاعل من تلقاء نفسه في الخلية الغلفانية؟</>, fields: [{ id: 's3q3', label: 'السبب', accept: ['الزنك أكثر ميلا لفقدان الإلكترونات', 'الزنك أكثر فعالية', 'فرق الفعالية'], marks: 3, answer: <>لأن الزنك أكثر ميلاً لفقدان الإلكترونات من النحاس، فيتأكسد ويسير التيار في الدارة.</> }] },
            ],
        },
    ],
};

const fr: Exam = {
    title: 'Petit examen — Électrochimie',
    fact: 'Chimie · Unité 4 · Électrochimie',
    duration: '30 minutes',
    total: 20,
    intro: 'Trois exercices comme sur une copie de classe, avec des points par question. Répondez à tout, puis appuyez sur « Corriger l’examen » pour voir votre note et le corrigé. Ici, pas d’indice et pas de correction au fur et à mesure.',
    sections: [
        {
            n: 1, title: 'Exercice 1', marks: 6, lead: 'Dans la pile zinc-cuivre, répondez aux quatre questions (1,5 point par question).',
            questions: [
                { prompt: <>Quelle électrode s’oxyde dans cette pile ?</>, fields: [{ id: 's1q1', label: 'Électrode', accept: ['zinc', 'le zinc', 'zn', 'anode'], marks: 1.5, answer: <>Le zinc, qui perd des électrons et s’oxyde.</> }] },
                { prompt: <>Combien d’électrons un atome de zinc perd-il pour donner <F>Zn²⁺</F> ?</>, fields: [{ id: 's1q2', label: 'Électrons', accept: ['2'], target: '2', marks: 1.5, answer: <>Deux : <F>Zn → Zn²⁺ + 2e⁻</F>.</> }] },
                { prompt: <>Où a lieu la réduction : à l’anode ou à la cathode ?</>, fields: [{ id: 's1q3', label: 'Lieu', accept: ['cathode', 'la cathode'], marks: 1.5, answer: <>À la cathode, où les ions cuivre gagnent des électrons.</> }] },
                { prompt: <>Dans quel sens les électrons circulent-ils dans le circuit extérieur ?</>, fields: [{ id: 's1q4', label: 'Sens', accept: ['du zinc vers le cuivre', 'zinc vers cuivre', 'de lanode vers la cathode'], marks: 1.5, answer: <>Du zinc (anode) vers le cuivre (cathode).</> }] },
            ],
        },
        {
            n: 2, title: 'Exercice 2', marks: 7, lead: 'Complétez les définitions du tableau (1 point par case), puis répondez aux deux questions.',
            table: {
                head: ['Notion', 'Définition'],
                rows: [
                    ['Oxydation', { id: 's2r1', label: 'définition oxydation', accept: ['perte delectrons', 'perte', 'perte d electrons'], marks: 1, answer: <>Perte d’électrons.</> }],
                    ['Réduction', { id: 's2r2', label: 'définition réduction', accept: ['gain delectrons', 'gain', 'gain d electrons'], marks: 1, answer: <>Gain d’électrons.</> }],
                    ['Anode', { id: 's2r3', label: 'définition anode', accept: ['electrode ou se produit loxydation', 'oxydation'], marks: 1, answer: <>L’électrode où se produit l’oxydation.</> }],
                ],
            },
            questions: [
                { prompt: <>À quelle électrode a lieu l’oxydation dans une pile ?</>, fields: [{ id: 's2q1', label: 'Électrode', accept: ['anode', 'a lanode'], marks: 2, answer: <>À l’anode.</> }] },
                { prompt: <>Dans la pile zinc-cuivre, quel ion se forme à l’anode ?</>, fields: [{ id: 's2q2', label: 'Ion', accept: ['zn2+', 'ion zinc', 'zn²⁺'], marks: 2, answer: <><F>Zn²⁺</F>, car le zinc perd deux électrons.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercice 3', marks: 7, lead: 'Répondez aux trois questions.',
            questions: [
                { prompt: <>Que devient l’ion cuivre à la cathode dans la pile zinc-cuivre ?</>, fields: [{ id: 's3q1', label: 'Ion', accept: ['gagnent des electrons', 'devient du cuivre', 'cuivre metal', 'cu2+', 'cuivre', 'cu'], marks: 2, answer: <>Les ions <F>Cu²⁺</F> gagnent des électrons et donnent du cuivre métal.</> }] },
                { prompt: <>Combien d’électrons un ion <F>Cu²⁺</F> gagne-t-il pour devenir un atome de cuivre ?</>, fields: [{ id: 's3q2', label: 'Électrons', accept: ['2'], target: '2', marks: 2, answer: <>Deux : <F>Cu²⁺ + 2e⁻ → Cu</F>.</> }] },
                { prompt: <>Pourquoi la réaction se produit-elle spontanément dans la pile ?</>, fields: [{ id: 's3q3', label: 'Raison', accept: ['le zinc perd plus facilement ses electrons', 'zinc plus reactif', 'difference de reactivite'], marks: 3, answer: <>Parce que le zinc perd ses électrons plus facilement que le cuivre : il s’oxyde et le courant circule.</> }] },
            ],
        },
    ],
};

const en: Exam = {
    title: 'Small exam — Electrochemistry',
    fact: 'Chemistry · Unit 4 · Electrochemistry',
    duration: '30 minutes',
    total: 20,
    intro: 'Three exercises the way a school paper sets them, with marks on every question. Answer everything, then press “Mark the exam” to see your score and the model answers. There are no hints and no checking as you go here.',
    sections: [
        {
            n: 1, title: 'Exercise 1', marks: 6, lead: 'In the zinc-copper cell, answer the four questions (1.5 marks each).',
            questions: [
                { prompt: <>Which electrode is oxidised in this cell?</>, fields: [{ id: 's1q1', label: 'Electrode', accept: ['zinc', 'the zinc', 'zn', 'anode'], marks: 1.5, answer: <>Zinc, which loses electrons and is oxidised.</> }] },
                { prompt: <>How many electrons does a zinc atom lose to become <F>Zn²⁺</F>?</>, fields: [{ id: 's1q2', label: 'Electrons', accept: ['2'], target: '2', marks: 1.5, answer: <>Two: <F>Zn → Zn²⁺ + 2e⁻</F>.</> }] },
                { prompt: <>Where does reduction happen: at the anode or the cathode?</>, fields: [{ id: 's1q3', label: 'Where', accept: ['cathode', 'the cathode'], marks: 1.5, answer: <>At the cathode, where copper ions gain electrons.</> }] },
                { prompt: <>Which way do electrons flow in the external circuit?</>, fields: [{ id: 's1q4', label: 'Direction', accept: ['from zinc to copper', 'zinc to copper', 'anode to cathode'], marks: 1.5, answer: <>From zinc (anode) to copper (cathode).</> }] },
            ],
        },
        {
            n: 2, title: 'Exercise 2', marks: 7, lead: 'Complete the definitions (1 mark per cell), then answer the two questions.',
            table: {
                head: ['Term', 'Definition'],
                rows: [
                    ['Oxidation', { id: 's2r1', label: 'oxidation definition', accept: ['loss of electrons', 'loses electrons'], marks: 1, answer: <>Loss of electrons.</> }],
                    ['Reduction', { id: 's2r2', label: 'reduction definition', accept: ['gain of electrons', 'gains electrons'], marks: 1, answer: <>Gain of electrons.</> }],
                    ['Anode', { id: 's2r3', label: 'anode definition', accept: ['where oxidation happens', 'oxidation'], marks: 1, answer: <>The electrode where oxidation takes place.</> }],
                ],
            },
            questions: [
                { prompt: <>At which electrode does oxidation happen in a cell?</>, fields: [{ id: 's2q1', label: 'Electrode', accept: ['anode', 'the anode'], marks: 2, answer: <>At the anode.</> }] },
                { prompt: <>In the zinc-copper cell, which ion forms at the anode?</>, fields: [{ id: 's2q2', label: 'Ion', accept: ['zn2+', 'zinc ion', 'zn²⁺'], marks: 2, answer: <><F>Zn²⁺</F>, because zinc loses two electrons.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercise 3', marks: 7, lead: 'Answer the three questions.',
            questions: [
                { prompt: <>What happens to the copper ions at the cathode in the zinc-copper cell?</>, fields: [{ id: 's3q1', label: 'Ion', accept: ['gain electrons', 'become copper', 'copper metal', 'cu2+', 'copper', 'cu'], marks: 2, answer: <>The <F>Cu²⁺</F> ions gain electrons and become copper metal.</> }] },
                { prompt: <>How many electrons does a <F>Cu²⁺</F> ion gain to become a copper atom?</>, fields: [{ id: 's3q2', label: 'Electrons', accept: ['2'], target: '2', marks: 2, answer: <>Two: <F>Cu²⁺ + 2e⁻ → Cu</F>.</> }] },
                { prompt: <>Why does the reaction happen on its own in the cell?</>, fields: [{ id: 's3q3', label: 'Reason', accept: ['zinc loses electrons more easily', 'zinc is more reactive', 'difference in reactivity'], marks: 3, answer: <>Because zinc loses electrons more easily than copper: it is oxidised and the current flows.</> }] },
            ],
        },
    ],
};

export const c4Exam = { ar, fr, en };
