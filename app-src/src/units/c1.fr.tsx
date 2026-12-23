import React from 'react';
import { F, Lesson } from '../lesson';
import { c1Figures } from './c1-figures';
import { c1 } from './c1';

/* French version of chemistry unit 1. The Arabic original is c1.tsx; the English version is c1.en.tsx. */

export const c1fr: Lesson = {
    title: 'La structure de l’atome',
    fact: 'Chimie · Unité 1 · Structure de l’atome',
    intro:
        'Cette unité présente les constituants de l’atome, le numéro atomique et le nombre de masse, les isotopes et l’ion. Elle se termine par cinq exercices corrigés aussitôt.',
    figures: c1Figures,
    explain: [
        'L’atome est la plus petite partie d’un élément qui en conserve les propriétés ; il est formé d’un noyau central autour duquel tournent les électrons.',
        <>Le noyau contient les protons positifs et les neutrons neutres, et il porte presque toute la masse de l’atome ; les électrons ont une charge négative et une masse très petite.</>,
        <>Le numéro atomique <F>Z</F> est le nombre de protons et il définit l’élément ; le nombre de masse <F>A</F> est le nombre de protons et de neutrons réunis.</>,
        <>L’atome est électriquement neutre : son nombre d’électrons vaut <F>Z</F>, et son nombre de neutrons vaut <F>A − Z</F>.</>,
        'Les isotopes sont des atomes du même élément qui diffèrent par leur nombre de neutrons, et un ion est un atome qui a perdu ou gagné des électrons et devient ainsi positif ou négatif.',
    ],
    terms: [
        { name: 'L’atome', def: 'La plus petite partie d’un élément qui en conserve les propriétés ; il est formé d’un noyau et d’électrons.' },
        { name: 'Le noyau', def: 'Le centre de l’atome ; il contient les protons et les neutrons et porte presque toute sa masse.' },
        { name: 'Le proton', def: 'Particule du noyau de charge positive, de masse voisine d’une unité de masse atomique.' },
        { name: 'Le neutron', def: 'Particule du noyau sans charge, de masse proche de celle du proton.' },
        { name: 'L’électron', def: 'Particule de charge négative qui tourne autour du noyau ; sa masse est très petite.' },
        { name: 'Le numéro atomique', sym: 'Z', def: 'Le nombre de protons du noyau ; c’est lui qui définit l’élément.' },
        { name: 'Le nombre de masse', sym: 'A', def: 'Le nombre de protons et de neutrons réunis dans le noyau.' },
    ],
    mistake: {
        wrong: (
            <>
                Confondre numéro atomique et nombre de masse et calculer les électrons à partir de <F>A</F>, prendre les neutrons pour <F>Z</F>, ou croire qu’un ion change de nombre de protons.
            </>
        ),
        fix: (
            <>
                Le numéro atomique <F>Z</F> est le nombre de protons, et aussi le nombre d’électrons dans l’atome neutre ; le nombre de masse <F>A</F> compte les protons et les neutrons, donc les neutrons valent <F>A − Z</F>. Un ion ne change que par ses électrons.
            </>
        ),
    },
    rules: [
        <>L’atome est électriquement neutre : son nombre d’électrons égale son nombre de protons, c’est-à-dire <F>Z</F>.</>,
        <>Le numéro atomique <F>Z</F> est le nombre de protons, et c’est lui qui fixe la nature de l’élément.</>,
        <>Le nombre de masse <F>A</F> égale le nombre de protons plus le nombre de neutrons.</>,
        <>Le nombre de neutrons vaut <F>A − Z</F>.</>,
        <>Les isotopes sont des atomes du même élément : ils ont le même <F>Z</F> et diffèrent par le nombre de neutrons, donc par <F>A</F>.</>,
        <>Un ion se forme par perte ou gain d’électrons, et le nombre de protons ne change pas : l’ion est positif si l’atome perd des électrons, négatif s’il en gagne.</>,
    ],
    example: {
        prompt: (
            <>
                Un atome de sodium a pour numéro atomique <F>Z = 11</F> et pour nombre de masse <F>A = 23</F>. Combien a-t-il de protons, de neutrons et d’électrons ? Combien d’électrons a l’ion <F>Na⁺</F> ? Puis un atome de chlore <F>Z = 17</F> et <F>A = 35</F> : combien de neutrons, et combien d’électrons dans <F>Cl⁻</F> ?
            </>
        ),
        steps: [
            <>Le nombre de protons égale le numéro atomique : <F>11</F> protons.</>,
            <>Nombre de neutrons : <F>A − Z = 23 − 11 = 12</F> neutrons.</>,
            <>L’atome est neutre, donc son nombre d’électrons égale celui des protons : <F>11</F> électrons.</>,
            <>L’ion <F>Na⁺</F> provient de la perte d’un électron : il a <F>10</F> électrons.</>,
            <>Pour l’atome de chlore : <F>35 − 17 = 18</F> neutrons.</>,
            <>Et <F>Cl⁻</F> provient du gain d’un électron : il a <F>17 + 1 = 18</F> électrons.</>,
            <>Vérification : <F>11 + 12 = 23</F> et <F>17 + 18 = 35</F>, le nombre de masse dans les deux cas.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Un atome a pour numéro atomique <F>Z = 11</F> et pour nombre de masse <F>A = 23</F>. Combien a-t-il de neutrons ?</>,
            hint: <><F>A − Z</F></>,
            answer: (
                <>
                    <F>23 − 11 = 12</F> neutrons.
                </>
            ),
            accept: c1.exercises[0].accept,
            target: c1.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>Un atome a pour numéro atomique <F>Z = 17</F>. Combien a-t-il d’électrons ?</>,
            hint: <>L’atome est électriquement neutre.</>,
            answer: <>Le nombre d’électrons égale celui des protons, soit <F>17</F> électrons.</>,
            accept: c1.exercises[1].accept,
            target: c1.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>Un atome a pour numéro atomique <F>Z = 6</F> et pour nombre de masse <F>A = 14</F>. Combien a-t-il de neutrons ?</>,
            hint: <><F>A − Z</F></>,
            answer: (
                <>
                    <F>14 − 6 = 8</F> neutrons.
                </>
            ),
            accept: c1.exercises[2].accept,
            target: c1.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>Un ion provient d’un atome de numéro atomique <F>Z = 11</F> qui a perdu un électron. Combien d’électrons a cet ion ?</>,
            hint: <>La perte enlève des électrons et ne change pas les protons.</>,
            answer: (
                <>
                    L’atome a <F>11</F> électrons ; en perdant un, l’ion en a <F>10</F>.
                </>
            ),
            accept: c1.exercises[3].accept,
            target: c1.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>Deux atomes du même élément ont pour nombres de masse <F>12</F> et <F>14</F>, avec le même numéro atomique <F>6</F>. Sont-ils des isotopes ?</>,
            hint: <>Les isotopes ont le même <F>Z</F> et diffèrent par <F>A</F>.</>,
            answer: <>Oui, ce sont des isotopes : même numéro atomique <F>6</F>, et des nombres de neutrons différents, <F>6</F> et <F>8</F>.</>,
            accept: [...c1.exercises[4].accept, 'oui', 'ce sont des isotopes', 'des isotopes'],
        },
    ],
    examIncluded: c1.examIncluded,
    examLead: <>La première unité figure dans la liste de l’examen de la classe de 9e selon la dernière liste officielle publiée.</>,
    caveat: <>Les sections de cette unité sont tirées du document de chimie, à l’exclusion des parties suspendues qu’il indique.</>,
};
