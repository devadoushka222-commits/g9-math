import React from 'react';
import { F, Lesson } from '../lesson';
import { c2Figures } from './c2-figures';
import { c2 } from './c2';

/* French version of chemistry unit 2. The Arabic original is c2.tsx; the English version is c2.en.tsx. */

export const c2fr: Lesson = {
    title: 'Répartition des électrons et tableau périodique',
    fact: 'Chimie · Unité 2 · Répartition des électrons et tableau périodique',
    intro:
        'Cette unité présente la répartition des électrons en couches, les électrons externes, et le lien entre cette répartition et la place dans le tableau périodique. Elle se termine par cinq exercices corrigés aussitôt.',
    figures: c2Figures,
    explain: [
        'Les électrons se répartissent autour du noyau en couches : la couche K en contient deux, la couche L huit, et la couche M huit également à ce niveau.',
        <>On remplit d’abord la couche la plus proche du noyau, puis la suivante, et on n’ouvre pas de nouvelle couche avant d’avoir rempli la précédente.</>,
        <>La couche externe est la dernière couche occupée, et ses électrons sont ceux qui déterminent le comportement chimique de l’atome.</>,
        <>Dans le tableau périodique, le nombre de couches occupées fixe la période, et le nombre d’électrons externes fixe la colonne.</>,
        'Les éléments d’une même colonne se ressemblent parce qu’ils ont le même nombre d’électrons externes ; un gaz noble a sa couche externe remplie et reste donc inactif.',
    ],
    terms: [
        { name: 'La couche électronique', def: 'Un niveau occupé par les électrons autour du noyau, appelé K, L puis M.' },
        { name: 'La couche externe', def: 'La dernière couche occupée de l’atome ; c’est elle qui détermine le comportement chimique.' },
        { name: 'Les électrons externes', def: 'Les électrons de la couche externe, appelés aussi électrons de valence.' },
        { name: 'La période', def: 'Une ligne horizontale du tableau périodique, qui réunit les éléments ayant le même nombre de couches occupées.' },
        { name: 'La colonne', def: 'Une famille verticale du tableau périodique, qui réunit les éléments ayant le même nombre d’électrons externes.' },
        { name: 'Le gaz noble', def: 'Un élément dont la couche externe est remplie et qui ne réagit donc pas facilement.' },
        { name: 'Le tableau périodique moderne', def: 'Un tableau qui range les éléments par numéro atomique croissant et par répartition des électrons.' },
    ],
    mistake: {
        wrong: (
            <>
                Remplir la couche externe avant les couches internes, prendre le nombre total d’électrons pour le numéro de colonne, ou confondre période et colonne en lisant le nombre de couches comme une colonne.
            </>
        ),
        fix: (
            <>
                On remplit les couches de l’intérieur vers l’extérieur, <F>K</F> puis <F>L</F> puis <F>M</F> ; le numéro de période est le nombre de couches occupées, et la colonne se déduit du nombre d’électrons externes comme dans le tableau : un électron pour la première colonne, sept pour la dix-septième.
            </>
        ),
    },
    rules: [
        <>Les électrons se répartissent en couches : la couche <F>K</F> en contient deux, la couche <F>L</F> huit, et la couche <F>M</F> huit.</>,
        <>On remplit d’abord <F>K</F>, puis <F>L</F>, puis <F>M</F>, et on n’ouvre pas de nouvelle couche avant d’avoir rempli la précédente.</>,
        'Le nombre d’électrons de la couche externe fixe la colonne dans le tableau périodique.',
        'Le nombre de couches occupées fixe la période dans le tableau périodique.',
        'Les éléments d’une même colonne ont le même nombre d’électrons externes, et c’est pourquoi leurs propriétés chimiques se ressemblent.',
        <>Un gaz noble a sa couche externe remplie : il est chimiquement inactif, comme le néon de répartition <F>K2 L8</F>.</>,
    ],
    example: {
        prompt: (
            <>
                Écrivez la répartition des électrons du sodium <F>(Z = 11)</F>, du chlore <F>(Z = 17)</F> et du magnésium <F>(Z = 12)</F>, puis indiquez la période et la colonne de chacun.
            </>
        ),
        steps: [
            <>Sodium <F>Z = 11</F> : on remplit <F>K</F> avec deux électrons, puis <F>L</F> avec huit, et il reste un électron en <F>M</F> : répartition <F>K2 L8 M1</F>.</>,
            'Trois couches occupées, donc le sodium est dans la troisième période ; un seul électron externe, donc dans la première colonne.',
            <>Chlore <F>Z = 17</F> : <F>K2 L8 M7</F>, donc trois couches occupées, troisième période, et sept électrons externes, donc dix-septième colonne.</>,
            <>Magnésium <F>Z = 12</F> : <F>K2 L8 M2</F>, donc troisième période et deuxième colonne.</>,
            <>Vérification des sommes : <F>2 + 8 + 1 = 11</F>, <F>2 + 8 + 7 = 17</F> et <F>2 + 8 + 2 = 12</F>, le numéro atomique dans chaque cas.</>,
            <>Le néon <F>Z = 10</F> a pour répartition <F>K2 L8</F> : sa couche externe est remplie, c’est un gaz noble inactif.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Un atome a pour numéro atomique <F>Z = 11</F>. Combien d’électrons compte sa couche externe ?</>,
            hint: <>Répartissez <F>2</F> en <F>K</F>, <F>8</F> en <F>L</F>, et le reste en <F>M</F>.</>,
            answer: (
                <>
                    Répartition <F>K2 L8 M1</F> : un électron dans la couche externe.
                </>
            ),
            accept: c2.exercises[0].accept,
            target: c2.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>Un atome a pour numéro atomique <F>Z = 17</F>. Combien de couches occupées a-t-il ?</>,
            hint: <>Répartissez les <F>17</F> électrons sur les couches.</>,
            answer: (
                <>
                    Répartition <F>K2 L8 M7</F> : trois couches occupées.
                </>
            ),
            accept: c2.exercises[1].accept,
            target: c2.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>Un atome a pour numéro atomique <F>Z = 12</F>. Combien a-t-il d’électrons externes ?</>,
            hint: <>Répartition <F>K2 L8</F>, puis le reste en <F>M</F>.</>,
            answer: (
                <>
                    <F>12</F> électrons : <F>K2 L8 M2</F>, donc deux électrons dans la couche externe.
                </>
            ),
            accept: c2.exercises[2].accept,
            target: c2.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>Un élément a pour répartition électronique <F>K2 L8</F>. Dans quelle période se trouve-t-il ?</>,
            hint: <>Le nombre de couches occupées est le numéro de période.</>,
            answer: <>Deux couches occupées : l’élément est dans la deuxième période, c’est le néon.</>,
            accept: [...c2.exercises[3].accept, 'deuxieme', 'deuxieme periode', '2e', 'deuxieme periode'],
        },
        {
            n: 5,
            prompt: <>Lequel des deux éléments est chimiquement inactif : celui de numéro atomique <F>10</F> ou celui de numéro atomique <F>11</F> ? Écrivez seulement le numéro atomique.</>,
            hint: <>L’élément inactif a sa couche externe remplie.</>,
            answer: (
                <>
                    L’élément <F>10</F> a pour répartition <F>K2 L8</F> : sa couche est remplie, il est inactif. L’élément <F>11</F> n’a qu’un électron externe.
                </>
            ),
            accept: c2.exercises[4].accept,
            target: c2.exercises[4].target,
        },
    ],
    examIncluded: c2.examIncluded,
    examLead: <>La deuxième unité figure dans la liste de l’examen de la classe de 9e selon la dernière liste officielle publiée.</>,
    caveat: <>Les sections de cette unité sont tirées du document de chimie, à l’exclusion des parties suspendues qu’il indique.</>,
};
