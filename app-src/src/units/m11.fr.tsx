import React from 'react';
import { F, Lesson } from '../lesson';
import { m11Figures } from './m11-figures';
import { m11 } from './m11';

/* French version of unit 11. Arabic original: m11.tsx. English version: m11.en.tsx.
   Accepted answers come from the Arabic exercise so the three languages agree. */

export const m11fr: Lesson = {
    title: 'Relevés statistiques',
    fact: 'Mathématiques · Unité 11 · Relevés statistiques',
    intro:
        'Cette unité présente la série statistique, les effectifs et les pourcentages, puis la moyenne, la médiane et l’étendue. Elle se termine par cinq exercices corrigés aussitôt.',
    figures: m11Figures,
    explain: [
        'Une série statistique, c’est l’ensemble des résultats d’une étude menée sur un groupe de personnes à propos d’un caractère, par exemple les notes d’une classe.',
        'On résume la série dans un tableau : chaque valeur avec son effectif, c’est-à-dire le nombre de personnes qui la portent ; la somme des effectifs est le nombre total de personnes.',
        'L’effectif relatif d’une valeur est son effectif divisé par l’effectif total ; multiplié par 100, il donne le pourcentage.',
        'La moyenne situe le centre de la série, la médiane la coupe en deux parties égales une fois les valeurs rangées, et l’étendue mesure sa dispersion.',
        'La moyenne peut ne pas être une valeur de la série, alors que la médiane est une valeur de la série ou la demi-somme des deux valeurs centrales.',
    ],
    terms: [
        { name: 'Série statistique', def: 'L’ensemble des résultats d’une étude menée sur un groupe à propos d’un caractère.' },
        { name: 'Population', def: 'L’ensemble des personnes dont on étudie le caractère ; son effectif est la somme des effectifs.' },
        { name: 'Caractère', def: 'La propriété étudiée, quantitative (un nombre, une taille, une note) ou qualitative (une couleur, un sport).' },
        { name: 'Effectif', def: 'Le nombre de personnes qui portent une valeur donnée du caractère.' },
        { name: 'Effectif relatif', def: 'L’effectif d’une valeur divisé par l’effectif total ; multiplié par 100, il donne un pourcentage.' },
        { name: 'Effectif cumulé croissant', def: 'La somme des effectifs des valeurs inférieures ou égales à une valeur donnée.' },
        { name: 'Moyenne', def: <>La somme des produits de chaque valeur par son effectif, divisée par l’effectif total <span className="app-end"><F>N</F>.</span></> },
        { name: 'Médiane', def: 'La valeur qui partage la série rangée en ordre croissant en deux parties égales.' },
        { name: 'Étendue', def: 'La différence entre la plus grande et la plus petite valeur de la série.' },
    ],
    mistake: {
        wrong: (
            <>
                Diviser par le nombre de valeurs différentes au lieu de l’effectif total, chercher la médiane avant de ranger les valeurs en ordre croissant,
                ou croire que l’étendue est seulement la plus grande valeur.
            </>
        ),
        fix: (
            <>
                On divise toujours par l’effectif total <F>N</F>, on range les valeurs en ordre croissant avant de chercher la médiane, et l’étendue est la
                différence entre la plus grande et la plus petite valeur.
            </>
        ),
    },
    rules: [
        <>La somme des effectifs est égale au nombre de personnes de la population ou de l’échantillon étudié.</>,
        <>La somme des effectifs relatifs vaut <F>1</F>, et celle des pourcentages vaut <span className="app-end"><F>100</F>.</span></>,
        <>L’effectif cumulé de la dernière valeur est égal à l’effectif total.</>,
        <>La moyenne vaut la somme des (valeur × effectif) divisée par <F>N</F>, et ce n’est pas forcément un nombre entier.</>,
        <>Médiane : on range les valeurs en ordre croissant ; si <F>N</F> est impair, c’est la valeur du milieu, si <F>N</F> est pair, c’est la moyenne des deux valeurs centrales.</>,
        <>L’étendue vaut la plus grande valeur moins la plus petite, et elle mesure la dispersion de la série.</>,
        <>Le pourcentage d’une valeur est son effectif relatif multiplié par <span className="app-end"><F>100</F>.</span></>,
    ],
    example: {
        prompt: (
            <>
                Notes de dix élèves : <F>8</F> deux fois, <F>10</F> cinq fois, <F>12</F> trois fois. Calculez les effectifs relatifs et les pourcentages, puis la moyenne, la médiane et l’étendue.
            </>
        ),
        steps: [
            <>Effectif total : <F>2 + 5 + 3 = 10</F> élèves.</>,
            <>Effectifs relatifs : <F>2/10 = 0,2</F>, <F>5/10 = 0,5</F> et <F>3/10 = 0,3</F>, et leur somme vaut <F>1</F></>,
            <>Pourcentages : <F>20%</F>, <F>50%</F> et <F>30%</F>, dont la somme vaut <F>100%</F></>,
            <>Produits des valeurs par leurs effectifs : <F>8 × 2 = 16</F>, <F>10 × 5 = 50</F> et <F>12 × 3 = 36</F>, dont la somme est <F>102</F></>,
            <>Moyenne : <F>102 ÷ 10 = 10,2</F>, la note moyenne.</>,
            <>On range les valeurs : <span className="app-end"><F>8 8 10 10 10 10 10 12 12 12</F>.</span> L’effectif est pair, les deux valeurs centrales sont <F>10</F> et <F>10</F>, donc la médiane est <F>10</F></>,
            <>Étendue : <F>12 − 8 = 4</F> : la série est resserrée autour de la moyenne.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Une série : la valeur <F>5</F> trois fois et la valeur <F>8</F> deux fois. Quelle est sa moyenne ?</>,
            hint: <>Additionnez les produits <F>5 × 3</F> et <F>8 × 2</F>, puis divisez par <F>5</F>.</>,
            answer: <><F>(5 × 3 + 8 × 2) ÷ 5 = (15 + 16) ÷ 5 = 31 ÷ 5 = 6,2</F></>,
            accept: m11.exercises[0].accept,
            target: m11.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>Dans la même série, quelle est l’étendue ?</>,
            hint: <>L’étendue est la différence entre la plus grande et la plus petite valeur.</>,
            answer: <><F>8 − 5 = 3</F></>,
            accept: m11.exercises[1].accept,
            target: m11.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>Une série rangée : <span className="app-end"><F>3 7 9 12 15</F>.</span> Quelle est sa médiane ?</>,
            hint: <>L’effectif est impair, la médiane est la valeur du milieu.</>,
            answer: <>Il y a <F>5</F> valeurs, la valeur du milieu est la troisième : <F>9</F></>,
            accept: m11.exercises[2].accept,
            target: m11.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>Dans une série, la valeur <F>14</F> apparaît six fois sur <F>10</F> personnes. Quel est le pourcentage de cette valeur ?</>,
            hint: <>L’effectif relatif est <F>6/10</F>, puis multipliez par <F>100</F>.</>,
            answer: <><F>6/10 = 0,6</F>, soit <F>60%</F></>,
            accept: m11.exercises[3].accept,
            target: m11.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>La valeur <F>10</F> quatre fois et la valeur <F>14</F> six fois. Quelle est la moyenne de la série ?</>,
            hint: <>La somme est <F>40 + 84</F> sur <F>10</F> personnes.</>,
            answer: <><F>(10 × 4 + 14 × 6) ÷ 10 = (40 + 84) ÷ 10 = 124 ÷ 10 = 12,4</F></>,
            accept: m11.exercises[4].accept,
            target: m11.exercises[4].target,
        },
    ],
    examIncluded: m11.examIncluded,
    examLead: <>La onzième unité ne figure pas dans la liste de l’examen du brevet, d’après la dernière liste officielle publiée.</>,
};
