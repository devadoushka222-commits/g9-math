import React from 'react';
import { F, Lesson } from '../lesson';
import { p5Figures } from './p5-figures';
import { p5 } from './p5';

/* French version of physics unit 5. The Arabic original is p5.tsx; the English version is p5.en.tsx. */

export const p5fr: Lesson = {
    title: 'Puissance et énergie électrique',
    fact: 'Physique · Chapitre 5 · Puissance et énergie électrique',
    intro:
        'Cette unité présente la puissance électrique et son unité, l’énergie électrique et le kilowattheure, le calcul du coût de la consommation et le choix du disjoncteur. Elle se termine par cinq exercices corrigés aussitôt.',
    figures: p5Figures,
    explain: [
        'La puissance électrique est ce qu’un appareil consomme chaque seconde, ou ce qu’un générateur produit ; son unité est le watt (W).',
        <>Elle se calcule à partir de la tension et de l’intensité : <F>P = U × I</F> ; un appareil sous <F>220 V</F> traversé par <F>5 A</F> a une puissance de <F>1100 W</F>.</>,
        <>L’énergie est ce que l’appareil consomme pendant une durée : <F>E = P × t</F>, mesurée en joules ou en kilowattheures dans l’usage domestique.</>,
        'Un kilowattheure vaut 3,6 × 10⁶ joules : c’est l’unité que lit le compteur et sur laquelle se calcule la facture.',
        'Le coût de la consommation est l’énergie en kilowattheures multipliée par le prix du kilowattheure ; pour choisir un disjoncteur, on additionne les puissances des appareils et on divise par 220.',
    ],
    terms: [
        { name: 'Puissance électrique', sym: 'P', def: 'L’énergie qu’un appareil consomme chaque seconde, ou qu’un générateur produit.' },
        { name: 'Le watt', sym: 'W', def: 'Unité de puissance : un watt pour un joule par seconde.' },
        { name: 'Énergie électrique', sym: 'E', def: 'Ce qu’un appareil consomme pendant une durée ; elle vaut la puissance multipliée par la durée.' },
        { name: 'Le joule', sym: 'J', def: 'Unité d’énergie du système international.' },
        { name: 'Le kilowattheure', sym: 'kWh', def: <>Unité pratique d’énergie, égale à <F>3,6 × 10⁶ J</F>, que mesure le compteur.</> },
        { name: 'Le compteur électrique', def: 'Appareil qui mesure l’énergie consommée dans le logement en kilowattheures.' },
        { name: 'Puissance nominale', def: 'La puissance inscrite sur la plaque de l’appareil, celle qu’il consomme en usage normal.' },
    ],
    mistake: {
        wrong: (
            <>
                Confondre puissance et énergie en croyant que le watt est une unité d’énergie, multiplier la puissance par une durée en minutes au lieu d’heures pour des kilowattheures, ou diviser par 1000 là où il faut diviser par 3 600 000.
            </>
        ),
        fix: (
            <>
                La puissance <F>P = U × I</F> s’exprime en watts et représente une consommation chaque seconde ; l’énergie vaut <F>E = P × t</F>. En kilowattheures, <F>P</F> est en kilowatts et <F>t</F> en heures ; pour passer aux joules on multiplie par <F>3,6 × 10⁶</F>.
            </>
        ),
    },
    rules: [
        <>Puissance électrique : <F>P = U × I</F>, son unité est le watt <F>(W)</F>.</>,
        <>Pour un conducteur ohmique : <F>P = R × I²</F> et <F>P = U²/R</F>, formes équivalentes tirées de la loi d’Ohm.</>,
        <>Énergie : <F>E = P × t</F>, en joules si <F>P</F> est en watts et <F>t</F> en secondes.</>,
        <>Un kilowattheure vaut <F>3,6 × 10⁶ J</F>, et le compteur mesure l’énergie consommée dans cette unité.</>,
        'Coût de la consommation = énergie en kilowattheures × prix du kilowattheure.',
        <>Pour choisir un fusible ou un disjoncteur, on calcule l’intensité totale <F>I = P/U</F> après avoir additionné les puissances des appareils.</>,
    ],
    example: {
        prompt: (
            <>
                Un chauffe-eau de puissance <F>2000 W</F> est branché sous <F>220 V</F> et fonctionne <F>3</F> heures. Quelle est l’intensité du courant ? Quelle énergie consomme-t-il, en kilowattheures et en joules ? Et quel est son coût si le kilowattheure vaut <F>0,1</F> unité monétaire ?
            </>
        ),
        steps: [
            <>Intensité : <F>I = P/U = 2000/220 ≈ 9,1 A</F>.</>,
            <>Puissance en kilowatts : <F>2 kW</F>, et durée <F>3 h</F>.</>,
            <>Énergie : <F>E = 2 × 3 = 6 kWh</F>.</>,
            <>En joules : <F>6 × 3,6 × 10⁶ = 21,6 × 10⁶ J</F>.</>,
            <>Coût : <F>6 × 0,1 = 0,6</F> unité monétaire.</>,
            <>Si le chauffe-eau ne fonctionnait qu’une heure : <F>E = 2 × 1 = 2 kWh</F>, et le coût <F>0,2</F>.</>,
            <>Le disjoncteur qui le protège doit supporter au moins <F>9,1 A</F> : on choisit un calibre supérieur à cette intensité.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Une lampe de puissance <F>100 W</F> est branchée sous <F>220 V</F>. Quelle est l’intensité du courant, en ampères, au centième près ?</>,
            hint: <><F>I = P/U</F></>,
            answer: (
                <>
                    <F>I = 100/220 ≈ 0,45 A</F>
                </>
            ),
            accept: p5.exercises[0].accept,
            target: p5.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>Un appareil de puissance <F>500 W</F> fonctionne <F>4</F> heures. Quelle énergie consomme-t-il, en kilowattheures ?</>,
            hint: <>Convertissez d’abord la puissance en kilowatts, puis multipliez par la durée.</>,
            answer: (
                <>
                    <F>P = 0,5 kW</F>, et <F>E = 0,5 × 4 = 2 kWh</F>
                </>
            ),
            accept: p5.exercises[1].accept,
            target: p5.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>Une énergie de <F>7200000 J</F>. Combien vaut-elle en kilowattheures ?</>,
            hint: <>Divisez par <F>3,6 × 10⁶</F>.</>,
            answer: (
                <>
                    <F>7200000 / 3600000 = 2 kWh</F>
                </>
            ),
            accept: p5.exercises[2].accept,
            target: p5.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>Un appareil fonctionne sous <F>220 V</F> avec un courant de <F>5 A</F>. Quelle est sa puissance, en watts ?</>,
            hint: <><F>P = U × I</F></>,
            answer: (
                <>
                    <F>P = 220 × 5 = 1100 W</F>
                </>
            ),
            accept: p5.exercises[3].accept,
            target: p5.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>Un logement a consommé <F>4 kWh</F> en un jour, et le kilowattheure vaut <F>0,15</F> unité monétaire. Quel est le coût de l’énergie ce jour-là ?</>,
            hint: <>Multipliez l’énergie par le prix.</>,
            answer: (
                <>
                    <F>4 × 0,15 = 0,6</F> unité monétaire.
                </>
            ),
            accept: p5.exercises[4].accept,
            target: p5.exercises[4].target,
        },
    ],
    examIncluded: p5.examIncluded,
    examLead: <>Le cinquième chapitre figure dans la liste de l’examen de la classe de 9e selon la dernière liste officielle publiée.</>,
    caveat: <>Les sections de ce chapitre ne sont pas encore établies sur le document du Centre de recherche et de développement pédagogiques, qui ne présente que les titres des chapitres : elles demandent une relecture par un professeur.</>,
};
