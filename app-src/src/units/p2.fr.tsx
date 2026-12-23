import React from 'react';
import { F, Lesson } from '../lesson';
import { p2Figures } from './p2-figures';
import { p2 } from './p2';

/* French version of physics unit 2. The Arabic original is p2.tsx; the English version is p2.en.tsx. */

export const p2fr: Lesson = {
    title: 'Les tensions alternatives',
    fact: 'Physique · Chapitre 2 · Tensions alternatives',
    intro:
        'Cette unité présente la tension alternative, la période, la fréquence, la valeur maximale et la valeur efficace, ainsi que la lecture d’un oscilloscope. Elle se termine par cinq exercices corrigés aussitôt.',
    figures: p2Figures,
    explain: [
        'Une tension alternative est une tension dont le sens et la valeur changent périodiquement au cours du temps ; sa source est un générateur alternatif, et la tension du secteur en fait partie.',
        <>La période <F>T</F> est la durée d’un cycle complet et son unité est la seconde ; la fréquence <F>f</F> est le nombre de périodes par seconde et son unité est le hertz. On a <F>f = 1/T</F>.</>,
        'La valeur maximale est la plus grande valeur atteinte par la tension pendant la période ; la valeur efficace est celle que donne le voltmètre, et elle est plus petite.',
        <>Au Liban, la fréquence du secteur est de <F>50 Hz</F>, donc la période vaut <F>0,02 s</F>, la valeur efficace est de <F>220 V</F> et la valeur maximale d’environ <F>311 V</F>.</>,
        'Sur l’oscilloscope, on lit la valeur maximale à partir de la déviation verticale et la période à partir de la déviation horizontale, chacune selon la sensibilité réglée.',
    ],
    terms: [
        { name: 'Tension alternative', def: 'Tension dont le sens et la valeur changent périodiquement au cours du temps.' },
        { name: 'La période', sym: 'T', def: 'La durée d’un cycle complet de la tension alternative ; son unité est la seconde.' },
        { name: 'La fréquence', sym: 'f', def: 'Le nombre de périodes complètes par seconde ; son unité est le hertz.' },
        { name: 'Le hertz', sym: 'Hz', def: 'Unité de fréquence : une période par seconde.' },
        { name: 'Valeur maximale', sym: 'Umax', def: 'La plus grande valeur atteinte par la tension alternative pendant la période.' },
        { name: 'Valeur efficace', sym: 'Ueff', def: 'La valeur que donne le voltmètre pour une tension alternative ; elle est plus petite que la valeur maximale.' },
        { name: 'L’oscilloscope', def: 'Appareil qui trace la variation de la tension au cours du temps sur un écran à quadrillage gradué.' },
    ],
    mistake: {
        wrong: (
            <>
                Croire que le voltmètre donne la valeur maximale, confondre période et fréquence en divisant là où il faut multiplier, ou lire la déviation sur l’écran sans la multiplier par la sensibilité verticale ou par la vitesse de balayage.
            </>
        ),
        fix: (
            <>
                Le voltmètre donne la valeur efficace, pas la valeur maximale, qui est <F>1,41</F> fois plus grande. Retenez <F>f = 1/T</F>, et que la lecture de l’écran se multiplie par la sensibilité verticale pour la tension et par la vitesse de balayage pour le temps.
            </>
        ),
    },
    rules: [
        'Une tension alternative change de sens et de valeur périodiquement ; sa source est un générateur alternatif, pas une pile.',
        <>La période <F>T</F> est la durée d’un cycle complet, en secondes, et la fréquence <F>f</F> le nombre de périodes par seconde, en hertz.</>,
        <>La relation entre période et fréquence : <F>f = 1/T</F>, d’où <F>T = 1/f</F>.</>,
        <>Au Liban : la fréquence est de <F>50 Hz</F>, donc la période <F>T = 0,02 s</F>, et la valeur efficace de la tension <F>220 V</F>.</>,
        <>La valeur maximale est plus grande que la valeur efficace : <F>Umax = Ueff × √2 ≈ 1,41 × Ueff</F>, d’où <F>Ueff ≈ Umax / 1,41</F>.</>,
        <>Sur l’oscilloscope : <F>Umax</F> est la déviation verticale multipliée par la sensibilité verticale, et <F>T</F> la déviation horizontale multipliée par la vitesse de balayage.</>,
    ],
    example: {
        prompt: (
            <>
                La tension du secteur a une valeur efficace de <F>220 V</F> et une fréquence de <F>50 Hz</F>. Quelle est sa valeur maximale ? Quelle est sa période ? Puis on observe sur l’oscilloscope une tension dont la déviation verticale est de <F>4</F> divisions avec une sensibilité de <F>2 V/div</F>, et la déviation horizontale de <F>4</F> divisions avec une vitesse de balayage de <F>5 ms/div</F>. Quelle est sa valeur maximale, sa valeur efficace et sa fréquence ?
            </>
        ),
        steps: [
            <>Valeur maximale : <F>Umax = 1,41 × 220 = 310,2 V</F>, soit environ <F>311 V</F>.</>,
            <>Période : <F>T = 1/f = 1/50 = 0,02 s</F>, soit <F>20 ms</F>.</>,
            <>Vérification : <F>1/0,02 = 50 Hz</F>, la fréquence donnée.</>,
            <>Sur l’oscilloscope : <F>Umax = 4 × 2 = 8 V</F>.</>,
            <>Valeur efficace : <F>Ueff = 8 / 1,41 ≈ 5,7 V</F>.</>,
            <>Période donnée par la déviation horizontale : <F>T = 4 × 5 ms = 20 ms = 0,02 s</F>.</>,
            <>Donc la fréquence <F>f = 1/0,02 = 50 Hz</F>, celle du secteur.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Une tension alternative a une période de <F>0,02 s</F>. Quelle est sa fréquence en hertz ?</>,
            hint: <>Utilisez <F>f = 1/T</F>.</>,
            answer: (
                <>
                    <F>f = 1/0,02 = 50 Hz</F>
                </>
            ),
            accept: p2.exercises[0].accept,
            target: p2.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>Une tension alternative a une fréquence de <F>50 Hz</F>. Quelle est sa période, en secondes ?</>,
            hint: <><F>T = 1/f</F></>,
            answer: (
                <>
                    <F>T = 1/50 = 0,02 s</F>
                </>
            ),
            accept: p2.exercises[1].accept,
            target: p2.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>La valeur efficace de la tension du secteur est de <F>220 V</F>. Quelle est sa valeur maximale en volts, arrondie au volt ?</>,
            hint: <>Multipliez par <F>1,41</F>.</>,
            answer: (
                <>
                    <F>Umax = 1,41 × 220 = 310,2 V</F>, soit environ <F>311 V</F>
                </>
            ),
            accept: p2.exercises[2].accept,
            target: p2.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>Une tension alternative a une valeur maximale de <F>12 V</F>. Quelle est sa valeur efficace en volts, arrondie au dixième ?</>,
            hint: <>Divisez par <F>1,41</F>.</>,
            answer: (
                <>
                    <F>Ueff = 12 / 1,41 ≈ 8,5 V</F>
                </>
            ),
            accept: p2.exercises[3].accept,
            target: p2.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>Quelle est l’unité de mesure de la fréquence ?</>,
            hint: <>Une période par seconde.</>,
            answer: <>L’unité de fréquence est le hertz, de symbole <F>Hz</F> : une période par seconde.</>,
            accept: [...p2.exercises[4].accept, 'hertz', 'le hertz', 'un hertz'],
        },
    ],
    examIncluded: p2.examIncluded,
    examLead: <>Le deuxième chapitre figure dans la liste de l’examen de la classe de 9e selon la dernière liste officielle publiée.</>,
    caveat: <>Les sections de ce chapitre ne sont pas encore établies sur le document du Centre de recherche et de développement pédagogiques, qui ne présente que les titres des chapitres : elles demandent une relecture par un professeur.</>,
};
