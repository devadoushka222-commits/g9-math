import React from 'react';
import { F, Lesson } from '../lesson';
import { p4Figures } from './p4-figures';
import { p4 } from './p4';

/* French version of physics unit 4. The Arabic original is p4.tsx; the English version is p4.en.tsx. */

export const p4fr: Lesson = {
    title: 'Les conducteurs ohmiques',
    fact: 'Physique · Chapitre 4 · Conducteurs ohmiques',
    intro:
        'Cette unité présente la loi d’Ohm, la résistance et son unité, la caractéristique d’un conducteur ohmique, et le calcul de la résistance équivalente en série et en dérivation. Elle se termine par cinq exercices corrigés aussitôt.',
    figures: p4Figures,
    explain: [
        <>Un conducteur ohmique est un conducteur dont la résistance obéit à la loi d’Ohm : elle reste constante quelle que soit la tension à ses bornes.</>,
        <>La loi d’Ohm relie tension, intensité et résistance : <F>U = R × I</F>, ce qui permet de calculer l’une des trois grandeurs si l’on connaît les deux autres.</>,
        <>La caractéristique d’un conducteur ohmique est une droite qui passe par l’origine, et sa pente est la résistance ; toute courbure du graphe signale un conducteur non ohmique.</>,
        <>En série, les résistances s’ajoutent ; en dérivation, on ajoute leurs inverses, et la résistance équivalente en dérivation est plus petite que la plus petite résistance du groupe.</>,
        'La résistance d’un conducteur dépend de sa longueur, de sa section et de sa matière : elle augmente avec la longueur et diminue quand la section augmente.',
    ],
    terms: [
        { name: 'Conducteur ohmique', def: 'Conducteur dont la résistance obéit à la loi d’Ohm et reste donc constante quand la tension change.' },
        { name: 'La résistance', sym: 'R', def: 'Grandeur qui exprime l’opposition d’un conducteur au passage du courant électrique.' },
        { name: 'L’ohm', sym: 'Ω', def: 'Unité de résistance : un ohm pour un volt par ampère.' },
        { name: 'La loi d’Ohm', def: 'La tension aux bornes d’un conducteur ohmique est égale au produit de sa résistance par l’intensité du courant qui le traverse.' },
        { name: 'La caractéristique', def: 'Le graphe de la tension en fonction de l’intensité du courant.' },
        { name: 'Résistance équivalente', def: 'La résistance unique qui remplace un ensemble de conducteurs dans le circuit.' },
        { name: 'Conducteur non ohmique', def: 'Conducteur dont la résistance n’obéit pas à la loi d’Ohm, comme une lampe à incandescence dont la résistance varie avec la température.' },
    ],
    mistake: {
        wrong: (
            <>
                Additionner les résistances en dérivation comme en série, croire que la résistance équivalente en dérivation est plus grande que chaque résistance, ou calculer la pente à partir de l’axe des intensités au lieu de celui des tensions.
            </>
        ),
        fix: (
            <>
                En série <F>R = R1 + R2</F>, en dérivation <F>1/R = 1/R1 + 1/R2</F>, et la résistance équivalente en dérivation est plus petite que la plus petite résistance. La pente de la caractéristique vaut <F>R = U/I</F>, soit la montée sur l’axe des tensions divisée par la course sur l’axe des intensités.
            </>
        ),
    },
    rules: [
        <>Loi d’Ohm : <F>U = R × I</F>, d’où <F>R = U/I</F> et <F>I = U/R</F>.</>,
        <>L’unité de résistance est l’ohm <F>(Ω)</F>, et <F>1 Ω = 1 V/A</F>.</>,
        <>La caractéristique d’un conducteur ohmique est une droite qui passe par l’origine, et sa pente est la résistance <F>R</F>.</>,
        'La résistance d’un conducteur augmente avec sa longueur, diminue quand sa section augmente, et dépend de sa matière.',
        <>En série, la résistance équivalente est la somme des résistances : <F>R = R1 + R2</F>.</>,
        <>En dérivation : <F>1/R = 1/R1 + 1/R2</F>, et pour deux conducteurs <F>R = (R1 × R2)/(R1 + R2)</F>.</>,
    ],
    example: {
        prompt: (
            <>
                Deux conducteurs ont pour résistances <F>R1 = 6 Ω</F> et <F>R2 = 3 Ω</F>. Quelle est leur résistance équivalente en série, puis en dérivation ? Et si le groupe en série est branché à un générateur de <F>9 V</F>, quelle est l’intensité du courant et quelle est la tension aux bornes de chaque conducteur ?
            </>
        ),
        steps: [
            <>En série : <F>R = R1 + R2 = 6 + 3 = 9 Ω</F>.</>,
            <>En dérivation : <F>1/R = 1/6 + 1/3 = 1/6 + 2/6 = 3/6</F>, d’où <F>R = 2 Ω</F>.</>,
            <>Vérification par la seconde formule : <F>(6 × 3)/(6 + 3) = 18/9 = 2 Ω</F>.</>,
            <>Le groupe en série sous <F>9 V</F> : <F>I = U/R = 9/9 = 1 A</F>.</>,
            <>Tension aux bornes du premier conducteur : <F>U1 = R1 × I = 6 × 1 = 6 V</F>.</>,
            <>Tension aux bornes du second : <F>U2 = R2 × I = 3 × 1 = 3 V</F>.</>,
            <>Vérification : <F>6 + 3 = 9 V</F>, la tension du générateur.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Un conducteur ohmique de résistance <F>4 Ω</F> est soumis à une tension de <F>12 V</F>. Quelle est l’intensité du courant, en ampères ?</>,
            hint: <><F>I = U/R</F></>,
            answer: (
                <>
                    <F>I = 12/4 = 3 A</F>
                </>
            ),
            accept: p4.exercises[0].accept,
            target: p4.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>Un conducteur ohmique est traversé par un courant de <F>0,5 A</F> sous une tension de <F>6 V</F>. Quelle est sa résistance, en ohms ?</>,
            hint: <><F>R = U/I</F></>,
            answer: (
                <>
                    <F>R = 6/0,5 = 12 Ω</F>
                </>
            ),
            accept: p4.exercises[1].accept,
            target: p4.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>Deux conducteurs de <F>4 Ω</F> et <F>6 Ω</F> sont montés en série. Quelle est la résistance équivalente, en ohms ?</>,
            hint: <>En série, les résistances s’ajoutent.</>,
            answer: (
                <>
                    <F>R = 4 + 6 = 10 Ω</F>
                </>
            ),
            accept: p4.exercises[2].accept,
            target: p4.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>Deux conducteurs de <F>6 Ω</F> et <F>3 Ω</F> sont montés en dérivation. Quelle est la résistance équivalente, en ohms ?</>,
            hint: <>Utilisez <F>(R1 × R2)/(R1 + R2)</F>.</>,
            answer: (
                <>
                    <F>(6 × 3)/(6 + 3) = 18/9 = 2 Ω</F>
                </>
            ),
            accept: p4.exercises[3].accept,
            target: p4.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>Un conducteur ohmique de résistance <F>1100 Ω</F> est branché sous <F>220 V</F>. Quelle est l’intensité du courant, en ampères ?</>,
            hint: <><F>I = U/R</F></>,
            answer: (
                <>
                    <F>I = 220/1100 = 0,2 A</F>
                </>
            ),
            accept: p4.exercises[4].accept,
            target: p4.exercises[4].target,
        },
    ],
    examIncluded: p4.examIncluded,
    examLead: <>Le quatrième chapitre figure dans la liste de l’examen de la classe de 9e selon la dernière liste officielle publiée.</>,
    caveat: <>Les sections de ce chapitre ne sont pas encore établies sur le document du Centre de recherche et de développement pédagogiques, qui ne présente que les titres des chapitres : elles demandent une relecture par un professeur.</>,
};
