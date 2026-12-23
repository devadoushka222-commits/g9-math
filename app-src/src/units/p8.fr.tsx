import React from 'react';
import { F, Lesson } from '../lesson';
import { p8Figures } from './p8-figures';
import { p8 } from './p8';

/* French version of physics unit 8. The Arabic original is p8.tsx; the English version is p8.en.tsx. */

export const p8fr: Lesson = {
    title: 'Équilibre d’un corps',
    fact: 'Physique · Chapitre 8 · Équilibre d’un corps',
    intro:
        'Cette unité présente la condition d’équilibre d’un solide, la résultante de deux forces, le centre de gravité et l’équilibre d’un corps suspendu. Elle se termine par cinq exercices corrigés aussitôt.',
    figures: p8Figures,
    explain: [
        'Un solide est en équilibre si la résultante des forces qui s’exercent sur lui est nulle : il reste alors immobile ou en mouvement rectiligne uniforme.',
        <>Deux forces se compensent si elles ont la même droite d’action, la même intensité et des sens opposés.</>,
        <>Pour calculer la résultante : si les deux forces ont la même droite d’action et des sens opposés, on soustrait <F>R = |F1 − F2|</F> et la résultante est dirigée comme la plus grande ; si elles ont le même sens, on additionne.</>,
        <>Le centre de gravité <F>G</F> est le point d’application du poids ; dans un corps homogène, c’est son centre de symétrie.</>,
        'Un corps suspendu par un point est en équilibre lorsque la verticale passant par le point de suspension traverse son centre de gravité : le centre se trouve alors sous le point de suspension.',
    ],
    terms: [
        { name: 'L’équilibre', def: 'L’état d’un corps immobile, ou en mouvement rectiligne uniforme.' },
        { name: 'La résultante', def: 'La force unique qui remplace un ensemble de forces dans son effet sur le corps.' },
        { name: 'Deux forces qui se compensent', def: 'Deux forces de même droite d’action, de même intensité et de sens opposés.' },
        { name: 'La droite d’action', def: 'La droite qui porte le point d’application de la force.' },
        { name: 'Le centre de gravité', sym: 'G', def: 'Le point d’application du poids ; dans un corps homogène, c’est son centre de symétrie.' },
        { name: 'La réaction', def: 'La force qu’un support exerce sur le corps ; à l’équilibre, elle s’oppose au poids.' },
        { name: 'La suspension', def: 'Fixation du corps par un seul point ; à l’équilibre, la verticale passant par ce point traverse son centre de gravité.' },
    ],
    mistake: {
        wrong: (
            <>
                Additionner les intensités de deux forces opposées sur la même droite d’action, croire qu’un corps est en équilibre dès que deux forces sont opposées même si leurs intensités diffèrent, ou chercher le centre de gravité en dehors du corps.
            </>
        ),
        fix: (
            <>
                Deux forces opposées sur la même droite d’action se soustraient : <F>R = |F1 − F2|</F>, et il n’y a équilibre que si les intensités sont égales, car la résultante est alors nulle. Le centre de gravité est le point d’application du poids ; dans un corps homogène, c’est son centre de symétrie.
            </>
        ),
    },
    rules: [
        'Un solide est en équilibre si la résultante des forces qui s’exercent sur lui est nulle.',
        'Deux forces se compensent si elles ont la même droite d’action, la même intensité et des sens opposés.',
        <>Résultante de deux forces de même droite d’action et de sens opposés : <F>R = |F1 − F2|</F>, dirigée comme la plus grande.</>,
        <>Résultante de deux forces de même droite d’action et de même sens : <F>R = F1 + F2</F>, de ce même sens.</>,
        'Le centre de gravité est le point d’application du poids ; dans un corps homogène, c’est son centre de symétrie.',
        'Un corps suspendu est en équilibre lorsque la verticale passant par le point de suspension traverse son centre de gravité.',
    ],
    example: {
        prompt: (
            <>
                Un corps de poids <F>20 N</F> est suspendu à un fil et reste immobile. Quelle est l’intensité de la tension du fil ? Puis quelle est la résultante de deux forces de <F>30 N</F> et <F>20 N</F> sur la même droite d’action et de sens opposés, et quelle serait-elle si elles avaient le même sens ?
            </>
        ),
        steps: [
            'Le corps est immobile, donc la résultante des deux forces qui agissent sur lui est nulle : le poids et la tension.',
            <>La tension a donc l’intensité du poids et le sens opposé : <F>T = 20 N</F>, dirigée vers le haut.</>,
            <>Pour deux forces opposées sur la même droite d’action : <F>R = 30 − 20 = 10 N</F>.</>,
            <>La résultante est dirigée comme la plus grande, c’est-à-dire comme la force de <F>30 N</F>.</>,
            <>Si elles avaient le même sens : <F>R = 30 + 20 = 50 N</F>, de ce même sens.</>,
            <>Vérification : <F>30 − 20 = 10</F> et <F>30 + 20 = 50</F>, les deux calculs se recoupent.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Deux forces de <F>30 N</F> et <F>20 N</F> ont la même droite d’action et des sens opposés. Quelle est l’intensité de leur résultante, en newtons ?</>,
            hint: <>Pour deux forces opposées, on soustrait.</>,
            answer: (
                <>
                    <F>R = 30 − 20 = 10 N</F>, dirigée comme la force de <F>30 N</F>
                </>
            ),
            accept: p8.exercises[0].accept,
            target: p8.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>Deux forces de <F>15 N</F> et <F>25 N</F> ont la même droite d’action et le même sens. Quelle est l’intensité de leur résultante, en newtons ?</>,
            hint: <>Pour deux forces de même sens, on additionne.</>,
            answer: (
                <>
                    <F>R = 15 + 25 = 40 N</F>
                </>
            ),
            accept: p8.exercises[1].accept,
            target: p8.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>Un corps de poids <F>50 N</F> est suspendu à un fil et reste immobile. Quelle est l’intensité de la tension du fil, en newtons ?</>,
            hint: <>À l’équilibre, les deux intensités sont égales.</>,
            answer: (
                <>
                    Le corps est en équilibre, donc la tension égale le poids : <F>T = 50 N</F>
                </>
            ),
            accept: p8.exercises[2].accept,
            target: p8.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>Quel est le poids d’un corps de masse <F>3 kg</F>, en newtons, avec <F>g = 9,8 N/kg</F> ?</>,
            hint: <><F>P = m × g</F></>,
            answer: (
                <>
                    <F>P = 3 × 9,8 = 29,4 N</F>
                </>
            ),
            accept: p8.exercises[3].accept,
            target: p8.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>Un corps est soumis à deux forces de <F>30 N</F> et <F>20 N</F> sur la même droite d’action et de sens opposés. Est-il en équilibre ?</>,
            hint: <>L’équilibre exige deux intensités égales.</>,
            answer: (
                <>
                    <F>R = 30 − 20 = 10 N</F>, la résultante n’est pas nulle : le corps n’est pas en équilibre.
                </>
            ),
            accept: [...p8.exercises[4].accept, 'non', 'pas en equilibre'],
        },
    ],
    examIncluded: p8.examIncluded,
    examLead: <>Le huitième chapitre figure dans la liste de l’examen de la classe de 9e selon la dernière liste officielle publiée.</>,
    caveat: <>Les sections de ce chapitre ne sont pas encore établies sur le document du Centre de recherche et de développement pédagogiques, qui ne présente que les titres des chapitres : elles demandent une relecture par un professeur.</>,
};
