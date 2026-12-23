import React from 'react';
import { F, Lesson } from '../lesson';
import { p1Figures } from './p1-figures';
import { p1 } from './p1';

/* French version of physics unit 1. The Arabic original is p1.tsx; the English version is p1.en.tsx.
   Exercises keep the Arabic accepted answers (accept, target) and add the French wording,
   so a student who switches language sees the same exercise with the same correct answer. */

export const p1fr: Lesson = {
    title: 'La tension continue',
    fact: 'Physique · Chapitre 1 · Tension continue',
    intro:
        'Cette unité présente la tension électrique continue, son unité de mesure et son appareil, ainsi que l’addition des tensions dans un montage en série et leur égalité en dérivation. Elle se termine par cinq exercices corrigés aussitôt.',
    figures: p1Figures,
    explain: [
        <>La tension électrique est la grandeur qui caractérise un générateur, ou la différence électrique entre les bornes d’un dipôle du circuit ; son symbole est <F>U</F>.</>,
        <>Son unité est le volt <F>(V)</F>, et elle se mesure avec un voltmètre que l’on branche en dérivation aux bornes du dipôle dont on veut mesurer la tension.</>,
        'La tension continue garde la même valeur et le même sens au cours du temps ; sa source est une pile ou un générateur de courant continu, et non le secteur.',
        <>Lorsque des dipôles ou des générateurs sont montés en série, la tension aux bornes de l’ensemble est la somme des tensions : <F>U = U1 + U2</F></>,
        'Lorsque des branches sont montées en dérivation, la tension aux bornes de chaque branche est égale à la tension aux bornes de l’ensemble.',
    ],
    terms: [
        { name: 'Tension électrique', sym: 'U', def: 'Grandeur qui caractérise un générateur, ou la différence électrique entre les bornes d’un dipôle du circuit.' },
        { name: 'Le volt', sym: 'V', def: 'Unité de mesure de la tension électrique.' },
        { name: 'Le voltmètre', def: 'Appareil qui mesure la tension ; il se branche en dérivation aux bornes du dipôle dont on mesure la tension.' },
        { name: 'Tension continue', def: 'Tension dont la valeur et le sens ne changent pas au cours du temps ; sa source est une pile ou un générateur de courant continu.' },
        { name: 'Le générateur', def: 'Source qui fournit la tension au circuit ; elle a une borne positive et une borne négative.' },
        { name: 'Les bornes', def: 'Les deux bornes du générateur : la positive et la négative. On relie la borne positive du voltmètre à la borne positive du générateur.' },
        { name: 'Montage en série', def: 'Branchement des dipôles l’un après l’autre, de sorte que le même courant les traverse.' },
    ],
    mistake: {
        wrong: (
            <>
                Brancher le voltmètre en série avec le dipôle, additionner les tensions en dérivation comme on le fait en série, ou négliger les bornes du voltmètre.
            </>
        ),
        fix: (
            <>
                Le voltmètre se branche toujours en dérivation, sa borne positive tournée vers la borne positive. Les tensions s’additionnent seulement en série ; en dérivation, la tension est la même aux bornes de chaque branche.
            </>
        ),
    },
    rules: [
        <>La tension électrique se note <F>U</F>, son unité est le volt <F>(V)</F>, et elle se mesure avec un voltmètre.</>,
        'Le voltmètre se branche en dérivation aux bornes du dipôle, jamais en série, sinon l’intensité du courant dans le circuit change.',
        'La tension continue garde la même valeur et le même sens au cours du temps ; son sens ne s’inverse pas comme celui d’une tension alternative.',
        <>Si deux générateurs sont montés en série, la tension aux bornes de l’ensemble est la somme de leurs tensions : <F>U = U1 + U2</F></>,
        <>Dans un montage en série, la tension aux bornes de l’ensemble est la somme des tensions aux bornes des dipôles : <F>U = U1 + U2 + …</F></>,
        'Dans un montage en dérivation, la tension aux bornes de chaque branche est égale à la tension aux bornes de l’ensemble.',
    ],
    example: {
        prompt: (
            <>
                Une pile de <F>9 V</F> est branchée à deux dipôles en série, et la tension aux bornes du premier dipôle est de <F>4 V</F>. Quelle est la tension aux bornes du second dipôle ? Et quelle est la tension de deux ensembles de deux piles de <F>1,5 V</F> montés en série ?
            </>
        ),
        steps: [
            <>Les deux dipôles sont en série avec la pile, donc la tension aux bornes de l’ensemble est celle de la pile : <F>U = 9 V</F>.</>,
            <>Loi d’additivité : <F>U = U1 + U2</F>, soit <F>9 = 4 + U2</F>.</>,
            <>D’où <F>U2 = 5 V</F>.</>,
            <>Vérification : <F>4 + 5 = 9 V</F>, la tension de la pile.</>,
            <>Deux générateurs de <F>1,5 V</F> en série : <F>1,5 + 1,5 = 3 V</F>.</>,
            <>Et si deux branches sont montées en dérivation sur cet ensemble, la tension aux bornes de chaque branche est de <F>3 V</F>, car la tension ne se partage pas en dérivation.</>,
            <>Pour mesurer la tension de la pile, on place le voltmètre en dérivation à ses bornes, sa borne positive vers la borne positive.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Deux piles de <F>1,5 V</F> sont montées en série. Quelle est la tension aux bornes de l’ensemble, en volts ?</>,
            hint: <>En série, on additionne les tensions.</>,
            answer: (
                <>
                    <F>U = 1,5 + 1,5 = 3 V</F>
                </>
            ),
            accept: p1.exercises[0].accept,
            target: p1.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>Un ensemble a une tension de <F>12 V</F> et comprend deux dipôles en série ; la tension du premier est de <F>5 V</F>. Quelle est la tension du second, en volts ?</>,
            hint: <>Utilisez <F>U = U1 + U2</F>.</>,
            answer: (
                <>
                    <F>12 = 5 + U2</F>, d’où <F>U2 = 7 V</F>
                </>
            ),
            accept: p1.exercises[1].accept,
            target: p1.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>Quelle est l’unité de mesure de la tension électrique ?</>,
            hint: <>L’unité porte le nom du savant Volta.</>,
            answer: <>L’unité de la tension est le volt, de symbole <F>V</F>.</>,
            accept: [...p1.exercises[2].accept, 'le volt', 'un volt'],
        },
        {
            n: 4,
            prompt: <>Comment branche-t-on le voltmètre dans le circuit pour mesurer la tension d’un dipôle : en série ou en dérivation ?</>,
            hint: <>Si tout le courant passait dans le voltmètre, le circuit serait modifié.</>,
            answer: <>On branche le voltmètre en dérivation aux bornes du dipôle, sa borne positive vers la borne positive du générateur.</>,
            accept: [...p1.exercises[3].accept, 'dérivation', 'en dérivation', 'la dérivation', 'parallèle', 'en parallèle', 'le parallèle', 'montage en dérivation'],
        },
        {
            n: 5,
            prompt: <>Trois piles de <F>1,5 V</F> sont montées en série. Quelle est la tension totale, en volts ?</>,
            hint: <>Additionnez les trois tensions.</>,
            answer: (
                <>
                    <F>1,5 + 1,5 + 1,5 = 4,5 V</F>
                </>
            ),
            accept: p1.exercises[4].accept,
            target: p1.exercises[4].target,
        },
    ],
    examIncluded: p1.examIncluded,
    examLead: <>Le premier chapitre figure dans la liste de l’examen de la classe de 9e selon la dernière liste officielle publiée.</>,
    caveat: <>Les sections de ce chapitre ne sont pas encore établies sur le document du Centre de recherche et de développement pédagogiques, qui ne présente que les titres des chapitres : elles demandent une relecture par un professeur.</>,
};
