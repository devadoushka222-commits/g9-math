import React from 'react';
import { F, Lesson } from '../lesson';
import { p9Figures } from './p9-figures';
import { p9 } from './p9';

/* French version of physics unit 9. The Arabic original is p9.tsx; the English version is p9.en.tsx. */

export const p9fr: Lesson = {
    title: 'La poussée d’Archimède',
    fact: 'Physique · Chapitre 9 · Poussée d’Archimède',
    intro:
        'Ce chapitre présente la poussée d’Archimède et les facteurs qui fixent son intensité, le poids apparent, et les conditions de flottaison et d’immersion. Il se termine par cinq exercices corrigés aussitôt.',
    figures: p9Figures,
    explain: [
        'Un corps plongé dans un liquide reçoit de sa part une force verticale vers le haut appelée poussée d’Archimède : c’est elle qui allège son poids dans l’eau.',
        <>L’intensité de cette poussée dépend de la masse volumique du liquide et du volume de la partie immergée : <F>F = ρ × V × g</F> ; elle ne dépend ni de la masse du corps ni de sa profondeur.</>,
        <>Le volume de liquide déplacé est égal au volume de la partie immergée du corps, et la poussée s’applique au centre de gravité de ce volume.</>,
        <>Le poids apparent dans le liquide est le poids réel diminué de la poussée : <F>P′ = P − F</F> ; c’est pourquoi le corps paraît plus léger une fois plongé.</>,
        'Si la poussée est plus grande que le poids, le corps flotte ; si le poids est plus grand, il coule, c’est-à-dire selon la comparaison de la masse volumique du corps avec celle du liquide.',
    ],
    terms: [
        { name: 'Poussée d’Archimède', sym: 'F', def: 'Force verticale vers le haut exercée par le liquide sur un corps qui y est plongé.' },
        { name: 'Corps immergé', def: 'Corps placé entièrement ou partiellement dans le liquide ; le volume de la partie entrée est le volume immergé.' },
        { name: 'Volume déplacé', def: 'Le volume de liquide déplacé par le corps, égal au volume de la partie immergée.' },
        { name: 'Masse volumique du liquide', sym: 'ρ', def: <>La masse de l’unité de volume du liquide, en kilogrammes par mètre cube <F>(kg/m³)</F>.</> },
        { name: 'Poids apparent', sym: 'P′', def: 'Le poids mesuré dans le liquide ; il est plus petit que le poids réel : on lui retranche la poussée d’Archimède.' },
        { name: 'La flottaison', def: 'Le fait qu’un corps reste à la surface du liquide ou dans le liquide sans couler, parce que la poussée équilibre son poids.' },
        { name: 'Immersion totale', def: 'Le corps entièrement entré dans le liquide ; le volume déplacé est alors le plus grand possible.' },
    ],
    mistake: {
        wrong: (
            <>
                Croire que la poussée d’Archimède dépend de la profondeur du corps ou de sa masse, utiliser le volume total du corps alors qu’il n’est que partiellement immergé, ou oublier de retrancher la poussée pour calculer le poids apparent.
            </>
        ),
        fix: (
            <>
                La poussée vaut <F>F = ρ × V × g</F>, où <F>V</F> est le volume de la partie immergée seulement, et elle ne change pas avec la profondeur. Le poids apparent vaut <F>P′ = P − F</F> : on retranche la poussée avant de lire la mesure.
            </>
        ),
    },
    rules: [
        'La poussée d’Archimède est verticale et dirigée vers le haut ; sa droite d’action passe par le centre de gravité du liquide déplacé.',
        <>Son intensité se calcule par <F>F = ρ × V × g</F>, où <F>ρ</F> est la masse volumique du liquide, <F>V</F> le volume de la partie immergée et <F>g = 9,8 N/kg</F>.</>,
        <>La poussée ne dépend ni de la masse du corps ni de sa profondeur dans le liquide, mais du volume immergé et de la masse volumique du liquide.</>,
        <>Le poids apparent vaut le poids réel diminué de la poussée d’Archimède : <F>P′ = P − F</F>.</>,
        <>Un corps flotte si son poids est plus petit que la poussée d’Archimède en immersion totale, c’est-à-dire si sa masse volumique est plus petite que celle du liquide.</>,
        <>Un corps coule si son poids est plus grand que la poussée d’Archimède, c’est-à-dire si sa masse volumique est plus grande que celle du liquide.</>,
        'En flottaison, le poids et la poussée se compensent : la partie immergée est celle dont le volume rend la poussée égale au poids.',
    ],
    example: {
        prompt: (
            <>
                Un corps de volume <F>0,002 m³</F> et de poids <F>24 N</F> est plongé entièrement dans de l’eau de masse volumique <F>1000 kg/m³</F>. Calculez la poussée d’Archimède et le poids apparent, puis dites si le corps flotte ou coule.
            </>
        ),
        steps: [
            <>Les données : <F>V = 0,002 m³</F>, <F>ρ = 1000 kg/m³</F>, <F>g = 9,8 N/kg</F> et le poids <F>P = 24 N</F>.</>,
            <>On calcule la poussée : <F>F = ρ × V × g = 1000 × 0,002 × 9,8</F>.</>,
            <>Donc <F>F = 19,6 N</F>, la poussée exercée par l’eau sur le corps entièrement immergé.</>,
            <>Poids apparent : <F>P′ = P − F = 24 − 19,6 = 4,4 N</F>.</>,
            'Le poids apparent est positif : le corps reste lourd dans l’eau et ne remonte pas de lui-même.',
            <>Comme le poids <F>24 N</F> est plus grand que la poussée <F>19,6 N</F>, le corps coule.</>,
            <>Vérification par la masse volumique du corps : <F>24 ÷ (0,002 × 9,8) ≈ 1224 kg/m³</F>, plus grande que celle de l’eau <F>1000 kg/m³</F>, donc il coule.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Un corps de volume <F>0,003 m³</F> est entièrement plongé dans de l’eau <F>(ρ = 1000 kg/m³)</F>. Quelle est l’intensité de la poussée d’Archimède, en newtons ? (prendre <F>g = 9,8 N/kg</F>)</>,
            hint: <>Appliquez <F>F = ρ × V × g</F>.</>,
            answer: <><F>F = 1000 × 0,003 × 9,8 = 29,4 N</F></>,
            accept: p9.exercises[0].accept,
            target: p9.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>Ce même corps pèse <F>20 N</F> et la poussée vaut <F>29,4 N</F>. Flotte-t-il ou coule-t-il ?</>,
            hint: <>Comparez le poids et la poussée.</>,
            answer: <>La poussée est plus grande que le poids : le corps remonte et flotte à la surface de l’eau.</>,
            accept: [...p9.exercises[1].accept, 'il flotte', 'flotte', 'flotter'],
        },
        {
            n: 3,
            prompt: <>Un corps pèse <F>12 N</F> et la poussée d’Archimède sur lui vaut <F>4,5 N</F>. Quel est son poids apparent dans le liquide, en newtons ?</>,
            hint: <>Retranchez la poussée du poids.</>,
            answer: <><F>P′ = 12 − 4,5 = 7,5 N</F></>,
            accept: p9.exercises[2].accept,
            target: p9.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>La poussée d’Archimède dépend-elle de la profondeur du corps dans le liquide ou du volume de sa partie immergée ?</>,
            hint: <>La relation <F>F = ρ × V × g</F> ne contient pas la profondeur.</>,
            answer: <>Elle dépend du volume de la partie immergée et de la masse volumique du liquide, et non de la profondeur.</>,
            accept: [...p9.exercises[3].accept, 'le volume immerge', 'volume immerge', 'la partie immergee', 'partie immergee'],
        },
        {
            n: 5,
            prompt: <>Un cube de volume <F>0,001 m³</F> est entièrement plongé dans un liquide de masse volumique <F>800 kg/m³</F>. Quelle est la poussée d’Archimède, en newtons ?</>,
            hint: <>Utilisez la masse volumique du liquide, pas celle de l’eau.</>,
            answer: <><F>F = 800 × 0,001 × 9,8 = 7,84 N</F></>,
            accept: p9.exercises[4].accept,
            target: p9.exercises[4].target,
        },
    ],
    examIncluded: p9.examIncluded,
    examLead: <>Le neuvième chapitre n’est pas dans la liste de l’examen de la classe de 9e selon la dernière liste officielle publiée.</>,
    caveat: <>Les sections de ce chapitre ne sont pas encore établies sur le document du Centre de recherche et de développement pédagogiques, qui ne présente que les titres des chapitres : elles demandent une relecture par un professeur.</>,
};
