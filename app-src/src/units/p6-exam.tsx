import React from 'react';
import { F } from '../lesson';
import { Exam } from '../exam';

/* Physics unit 6, a school-style mini exam: three exercises, 20 marks, 30 minutes. */

const ar: Exam = {
    title: 'امتحان صغير — العدسات',
    fact: 'فيزياء · الفصل 6 · العدسات',
    duration: '30 دقيقة',
    total: 20,
    intro: 'ثلاثة تمارين كما في ورقة المدرسة، ولكل سؤال علامة. أجب عن كل الأسئلة ثم اضغط «صحّح الامتحان» لترى علامتك والإجابات النموذجية. لا توجد مساعدة ولا تصحيح فوري هنا.',
    sections: [
        {
            n: 1, title: 'التمرين الأول', marks: 6, lead: 'أجب عن الأسئلة الأربعة (1.5 علامة لكل سؤال).',
            questions: [
                { prompt: <>عدسة أسمك في وسطها منها على حافتها: مجمعة أم مفرقة؟</>, fields: [{ id: 's1q1', label: 'النوع', accept: ['مجمعة', 'المجمعة', 'مجمعه'], marks: 1.5, answer: <>مجمعة: الوسط الأسمك يجمع الأشعة المتوازية في البؤرة.</> }] },
                { prompt: <>أين تتجمع الأشعة الواردة الموازية للمحور البصري على عدسة مجمعة؟</>, fields: [{ id: 's1q2', label: 'النقطة', accept: ['البؤرة', 'البؤره', 'f'], marks: 1.5, answer: <>في البؤرة <F>F</F> الواقعة على المحور البصري على بعد <F>f</F> من المركز البصري.</> }] },
                { prompt: <>الشعاع المار بالمركز البصري <F>O</F>: هل ينحرف؟</>, fields: [{ id: 's1q3', label: 'الجواب', accept: ['لا', 'لا ينحرف'], marks: 1.5, answer: <>لا ينحرف، بل يمضي على استقامته.</> }] },
                { prompt: <>جسم موضوع في بؤرة عدسة مجمعة. هل تتكون له صورة؟</>, fields: [{ id: 's1q4', label: 'الجواب', accept: ['لا', 'لا تتكون', 'لا تتكون صوره'], marks: 1.5, answer: <>لا تتكون صورة، لأن الأشعة تخرج متوازية ولا تتقاطع.</> }] },
            ],
        },
        {
            n: 2, title: 'التمرين الثاني', marks: 7, lead: 'أكمل نوع الصورة في كل حالة (علامة لكل خانة)، ثم أجب عن السؤالين.',
            table: {
                head: ['موضع الجسم', 'نوع الصورة'],
                rows: [
                    ['أبعد من البؤرة', { id: 's2r1', label: 'صف 1', accept: ['حقيقية مقلوبة', 'حقيقيه مقلوبه', 'حقيقية', 'مقلوبة'], marks: 1, answer: <>حقيقية مقلوبة، ويمكن استقبالها على شاشة.</> }],
                    ['في البؤرة', { id: 's2r2', label: 'صف 2', accept: ['لا صورة', 'لا توجد صورة', 'لا تتكون صورة', 'لا صوره', 'لا تتكون صوره'], marks: 1, answer: <>لا تتكون صورة، فالأشعة تخرج متوازية.</> }],
                    ['بين المركز البصري والبؤرة', { id: 's2r3', label: 'صف 3', accept: ['افتراضية', 'افتراضيه', 'وهمية'], marks: 1, answer: <>افتراضية، في الجهة نفسها من العدسة، ولا تُستقبل على شاشة.</> }],
                ],
            },
            questions: [
                { prompt: <>صورة يمكن استقبالها على شاشة: حقيقية أم افتراضية؟</>, fields: [{ id: 's2q1', label: 'النوع', accept: ['حقيقية', 'حقيقيه', 'الحقيقية'], marks: 2, answer: <>حقيقية، لأن الأشعة تتقاطع فعلاً في نقطة الصورة.</> }] },
                { prompt: <>عدسة أرق في وسطها منها على حافتها: مجمعة أم مفرقة؟</>, fields: [{ id: 's2q2', label: 'النوع', accept: ['مفرقة', 'المفرقة', 'مفرقه'], marks: 2, answer: <>مفرقة، لأنها تفرّق الأشعة المتوازية.</> }] },
            ],
        },
        {
            n: 3, title: 'التمرين الثالث', marks: 7, lead: 'أجب عن الأسئلة الثلاثة.',
            questions: [
                { prompt: <>ما هي المسافة البؤرية لعدسة مجمعة؟</>, fields: [{ id: 's3q1', label: 'التعريف', accept: ['المسافة بين المركز البصري والبؤرة', 'بين المركز البصري والبؤرة', 'المسافه بين المركز البصري والبؤره'], marks: 3, answer: <>المسافة بين المركز البصري <F>O</F> والبؤرة <F>F</F>، وتُقاس بالمتر أو بالسنتيمتر.</> }] },
                { prompt: <>بعد رسم شعاعين: تقاطعا بعد العدسة. الصورة حقيقية أم افتراضية؟</>, fields: [{ id: 's3q2', label: 'النوع', accept: ['حقيقية', 'حقيقيه'], marks: 2, answer: <>حقيقية، لأن الأشعة نفسها تتقاطع بعد العدسة.</> }] },
                { prompt: <>عدسة مجمعة مسافتها البؤرية <F>f = 10 cm</F>. ما بُعد بؤرتها عن المركز البصري بالسنتيمتر؟</>, fields: [{ id: 's3q3', label: 'البعد', accept: ['10', '10 cm', '10cm'], target: '10', marks: 2, answer: <>البؤرة <F>F</F> على المحور البصري على بعد <F>10 cm</F> من المركز البصري <F>O</F>، وهي المسافة البؤرية <F>f</F>.</> }] },
            ],
        },
    ],
};

const fr: Exam = {
    title: 'Petit examen — Les lentilles',
    fact: 'Physique · Chapitre 6 · Les lentilles',
    duration: '30 minutes',
    total: 20,
    intro: 'Trois exercices comme sur une copie de classe, avec des points par question. Répondez à tout, puis appuyez sur « Corriger l’examen » pour voir votre note et le corrigé. Ici, pas d’indice et pas de correction au fur et à mesure.',
    sections: [
        {
            n: 1, title: 'Exercice 1', marks: 6, lead: 'Répondez aux quatre questions (1,5 point par question).',
            questions: [
                { prompt: <>Une lentille plus épaisse au centre qu’aux bords : convergente ou divergente ?</>, fields: [{ id: 's1q1', label: 'Type', accept: ['convergente', 'convergent'], marks: 1.5, answer: <>Convergente : elle fait converger les rayons parallèles au foyer.</> }] },
                { prompt: <>Où convergent les rayons parallèles à l’axe optique d’une lentille convergente ?</>, fields: [{ id: 's1q2', label: 'Point', accept: ['foyer', 'le foyer', 'f'], marks: 1.5, answer: <>Au foyer <F>F</F>, situé sur l’axe optique à la distance <F>f</F> du centre optique.</> }] },
                { prompt: <>Le rayon qui passe par le centre optique <F>O</F> est-il dévié ?</>, fields: [{ id: 's1q3', label: 'Réponse', accept: ['non', 'no', 'il nest pas devie'], marks: 1.5, answer: <>Non, il continue en ligne droite.</> }] },
                { prompt: <>Un objet placé au foyer d’une lentille convergente : une image se forme-t-elle ?</>, fields: [{ id: 's1q4', label: 'Réponse', accept: ['non', 'no', 'aucune'], marks: 1.5, answer: <>Non : les rayons sortent parallèles et ne se croisent pas.</> }] },
            ],
        },
        {
            n: 2, title: 'Exercice 2', marks: 7, lead: 'Complétez le type d’image (1 point par case), puis répondez aux deux questions.',
            table: {
                head: ['Position de l’objet', 'Type d’image'],
                rows: [
                    ['au-delà du foyer', { id: 's2r1', label: 'ligne 1', accept: ['reelle renversee', 'reelle', 'renversee'], marks: 1, answer: <>Réelle et renversée, on peut la recevoir sur un écran.</> }],
                    ['au foyer', { id: 's2r2', label: 'ligne 2', accept: ['pas dimage', 'aucune', 'pas d image'], marks: 1, answer: <>Aucune image : les rayons sortent parallèles.</> }],
                    ['entre le centre optique et le foyer', { id: 's2r3', label: 'ligne 3', accept: ['virtuelle', 'imaginaire'], marks: 1, answer: <>Virtuelle, du même côté que l’objet, non recevable sur un écran.</> }],
                ],
            },
            questions: [
                { prompt: <>Une image recevable sur un écran : réelle ou virtuelle ?</>, fields: [{ id: 's2q1', label: 'Type', accept: ['reelle'], marks: 2, answer: <>Réelle : les rayons se croisent réellement au point image.</> }] },
                { prompt: <>Une lentille plus mince au centre qu’aux bords : convergente ou divergente ?</>, fields: [{ id: 's2q2', label: 'Type', accept: ['divergente', 'divergent'], marks: 2, answer: <>Divergente : elle écarte les rayons parallèles.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercice 3', marks: 7, lead: 'Répondez aux trois questions.',
            questions: [
                { prompt: <>Qu’appelle-t-on distance focale d’une lentille convergente ?</>, fields: [{ id: 's3q1', label: 'Définition', accept: ['distance entre le centre optique et le foyer', 'entre le centre optique et le foyer'], marks: 3, answer: <>La distance entre le centre optique <F>O</F> et le foyer <F>F</F>, en mètres ou en centimètres.</> }] },
                { prompt: <>Après construction, deux rayons se croisent derrière la lentille. L’image est-elle réelle ou virtuelle ?</>, fields: [{ id: 's3q2', label: 'Type', accept: ['reelle'], marks: 2, answer: <>Réelle, car les rayons eux-mêmes se croisent derrière la lentille.</> }] },
                { prompt: <>Une lentille convergente a une distance focale <F>f = 10 cm</F>. À quelle distance de son centre optique se trouve son foyer, en centimètres ?</>, fields: [{ id: 's3q3', label: 'Distance', accept: ['10', '10 cm', '10cm'], target: '10', marks: 2, answer: <>Le foyer <F>F</F> est sur l’axe optique, à <F>10 cm</F> du centre optique <F>O</F> : c’est la distance focale <F>f</F>.</> }] },
            ],
        },
    ],
};

const en: Exam = {
    title: 'Small exam — Lenses',
    fact: 'Physics · Chapter 6 · Lenses',
    duration: '30 minutes',
    total: 20,
    intro: 'Three exercises the way a school paper sets them, with marks on every question. Answer everything, then press “Mark the exam” to see your score and the model answers. There are no hints and no checking as you go here.',
    sections: [
        {
            n: 1, title: 'Exercise 1', marks: 6, lead: 'Answer the four questions (1.5 marks each).',
            questions: [
                { prompt: <>A lens thicker at the centre than at the edges: converging or diverging?</>, fields: [{ id: 's1q1', label: 'Type', accept: ['converging', 'convergent'], marks: 1.5, answer: <>Converging: it brings parallel rays together at the focus.</> }] },
                { prompt: <>Where do rays parallel to the axis meet after a converging lens?</>, fields: [{ id: 's1q2', label: 'Point', accept: ['focus', 'the focus', 'f'], marks: 1.5, answer: <>At the focus <F>F</F>, on the axis at distance <F>f</F> from the optical centre.</> }] },
                { prompt: <>Is the ray through the optical centre <F>O</F> bent?</>, fields: [{ id: 's1q3', label: 'Answer', accept: ['no', 'non'], marks: 1.5, answer: <>No, it carries straight on.</> }] },
                { prompt: <>An object at the focus of a converging lens: does an image form?</>, fields: [{ id: 's1q4', label: 'Answer', accept: ['no', 'non', 'none'], marks: 1.5, answer: <>No: the rays leave parallel and never cross.</> }] },
            ],
        },
        {
            n: 2, title: 'Exercise 2', marks: 7, lead: 'Complete the type of image (1 mark per cell), then answer the two questions.',
            table: {
                head: ['Object position', 'Type of image'],
                rows: [
                    ['beyond the focus', { id: 's2r1', label: 'row 1', accept: ['real inverted', 'real', 'inverted'], marks: 1, answer: <>Real and inverted, it can be caught on a screen.</> }],
                    ['at the focus', { id: 's2r2', label: 'row 2', accept: ['no image', 'none'], marks: 1, answer: <>No image: the rays leave parallel.</> }],
                    ['between the centre and the focus', { id: 's2r3', label: 'row 3', accept: ['virtual'], marks: 1, answer: <>Virtual, on the same side as the object, not catchable on a screen.</> }],
                ],
            },
            questions: [
                { prompt: <>An image that can be caught on a screen: real or virtual?</>, fields: [{ id: 's2q1', label: 'Type', accept: ['real'], marks: 2, answer: <>Real: the rays actually cross at the image point.</> }] },
                { prompt: <>A lens thinner at the centre than at the edges: converging or diverging?</>, fields: [{ id: 's2q2', label: 'Type', accept: ['diverging', 'divergent'], marks: 2, answer: <>Diverging: it spreads parallel rays apart.</> }] },
            ],
        },
        {
            n: 3, title: 'Exercise 3', marks: 7, lead: 'Answer the three questions.',
            questions: [
                { prompt: <>What is the focal length of a converging lens?</>, fields: [{ id: 's3q1', label: 'Definition', accept: ['distance between the optical centre and the focus', 'centre to focus'], marks: 3, answer: <>The distance between the optical centre <F>O</F> and the focus <F>F</F>, in metres or centimetres.</> }] },
                { prompt: <>After a ray construction, two rays cross behind the lens. Is the image real or virtual?</>, fields: [{ id: 's3q2', label: 'Type', accept: ['real'], marks: 2, answer: <>Real, because the rays themselves cross behind the lens.</> }] },
                { prompt: <>A converging lens has focal length <F>f = 10 cm</F>. How far is its focus from the optical centre, in centimetres?</>, fields: [{ id: 's3q3', label: 'Distance', accept: ['10', '10 cm', '10cm'], target: '10', marks: 2, answer: <>The focus <F>F</F> is on the optical axis, <F>10 cm</F> from the optical centre <F>O</F>: that is the focal length <F>f</F>.</> }] },
            ],
        },
    ],
};

export const p6Exam = { ar, fr, en };
