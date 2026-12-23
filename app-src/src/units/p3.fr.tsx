import React from 'react';
import { F, Lesson } from '../lesson';
import { p3Figures } from './p3-figures';
import { p3 } from './p3';

/* French version of physics unit 3. The Arabic original is p3.tsx; the English version is p3.en.tsx. */

export const p3fr: Lesson = {
    title: 'La tension du secteur',
    fact: 'Physique · Chapitre 3 · La tension du secteur',
    intro:
        'Cette unité présente la tension du secteur au Liban, les trois fils d’une prise de courant, et le rôle du disjoncteur, du fusible et du fil de terre dans la protection. Elle se termine par cinq exercices corrigés aussitôt.',
    figures: p3Figures,
    explain: [
        'Le courant arrive dans les logements par le réseau électrique sous forme d’une tension alternative, de valeur efficace <F>220 V</F> et de fréquence <F>50 Hz</F> au Liban.',
        <>Une prise de courant a trois fils : la phase qui porte la tension, le neutre qui ramène le courant, et le fil de terre qui protège.</>,
        <>Chaque fil a une couleur normalisée, et les distinguer est indispensable avant toute intervention sur le circuit.</>,
        <>Le disjoncteur différentiel protège la personne, car il coupe le courant en cas de fuite entre la phase et la terre ; le fusible protège les appareils lorsque l’intensité dépasse une valeur donnée.</>,
        'Si une personne touche la carcasse métallique d’un appareil mise sous tension par un défaut, c’est le fil de terre qui conduit le courant de fuite vers la terre et coupe le circuit.',
    ],
    terms: [
        { name: 'Le réseau électrique', def: 'Le réseau qui transporte l’électricité jusqu’aux logements ; sa tension est alternative.' },
        { name: 'La phase', def: 'Le fil qui porte la tension dans une prise de courant.' },
        { name: 'Le neutre', def: 'Le fil de retour d’une prise de courant ; sa tension est nulle par rapport à la terre.' },
        { name: 'Le fil de terre', def: 'Fil qui relie la carcasse métallique des appareils à la terre et protège la personne de l’électrocution.' },
        { name: 'Le disjoncteur différentiel', def: 'Disjoncteur qui coupe le courant en cas de fuite électrique entre la phase et la terre.' },
        { name: 'Le fusible', def: 'Fil fin qui fond et coupe le courant lorsque l’intensité dépasse une valeur donnée.' },
        { name: 'La prise de courant', def: 'Prise à trois fils : la phase, le neutre et le fil de terre.' },
    ],
    mistake: {
        wrong: (
            <>
                Croire que le neutre est le fil de terre, que le fusible remplace le disjoncteur différentiel, ou toucher la carcasse métallique d’un appareil avant d’avoir vérifié le fil de terre.
            </>
        ),
        fix: (
            <>
                Le neutre est un fil de retour dont la tension est nulle par rapport à la terre, tandis que le fil de terre n’est parcouru par aucun courant en fonctionnement normal. Le fusible protège contre une intensité trop grande, le disjoncteur différentiel contre une fuite, et l’un ne remplace pas l’autre.
            </>
        ),
    },
    rules: [
        <>La tension du secteur au Liban est alternative, de valeur efficace <F>220 V</F> et de fréquence <F>50 Hz</F>.</>,
        'Une prise de courant a trois fils : la phase, le neutre et le fil de terre, chacun d’une couleur normalisée.',
        'Aucun courant ne passe dans le fil de terre en fonctionnement normal, mais il conduit le courant de fuite vers la terre en cas de défaut.',
        'Le disjoncteur différentiel coupe le courant en cas de fuite, le fusible le coupe en cas d’intensité trop grande : leurs fonctions sont différentes.',
        'La carcasse métallique d’un appareil en contact avec la phase se trouve sous tension, et la toucher provoque une électrocution.',
        'On coupe le courant au disjoncteur avant toute intervention sur le circuit, et on ne touche jamais de fils dénudés.',
    ],
    example: {
        prompt: (
            <>
                Une lampe de résistance <F>1100 Ω</F> est branchée entre la phase et le neutre, et la tension du secteur est de <F>220 V</F>. Quelle est l’intensité du courant qui la traverse ? Quelle est sa puissance ? Puis que se passe-t-il pour la carcasse métallique d’un appareil qui touche la phase si le fil de terre est coupé ?
            </>
        ),
        steps: [
            <>La tension entre la phase et le neutre est celle du secteur : <F>U = 220 V</F>, et la résistance <F>R = 1100 Ω</F>.</>,
            <>Intensité : <F>I = U/R = 220/1100 = 0,2 A</F>.</>,
            <>Puissance de la lampe : <F>P = U × I = 220 × 0,2 = 44 W</F>.</>,
            'Si le fil de terre était intact, le courant de fuite passerait de la carcasse vers la terre et le disjoncteur différentiel couperait le circuit.',
            <>Si le fil de terre est coupé, la carcasse reste sous <F>220 V</F> sans que rien ne coupe le circuit.</>,
            'Toucher alors la carcasse expose la personne à une électrocution : on répare le fil de terre avant d’utiliser l’appareil.',
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Quelle est la valeur efficace de la tension du secteur au Liban, en volts ?</>,
            hint: <>C’est la tension inscrite sur les appareils ménagers.</>,
            answer: <>La valeur efficace est de <F>220 V</F>, et la fréquence de <F>50 Hz</F>.</>,
            accept: p3.exercises[0].accept,
            target: p3.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>Quelle est la fréquence de la tension du secteur au Liban, en hertz ?</>,
            hint: <>La période est de <F>0,02 s</F>.</>,
            answer: (
                <>
                    La fréquence est de <F>50 Hz</F>, car <F>f = 1/0,02 = 50 Hz</F>.
                </>
            ),
            accept: p3.exercises[1].accept,
            target: p3.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>Une lampe de résistance <F>1100 Ω</F> est branchée sous <F>220 V</F>. Quelle est l’intensité du courant qui la traverse, en ampères ?</>,
            hint: <>Utilisez la loi d’Ohm <F>I = U/R</F>.</>,
            answer: (
                <>
                    <F>I = 220/1100 = 0,2 A</F>
                </>
            ),
            accept: p3.exercises[2].accept,
            target: p3.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>Quel fil de la prise de courant protège la personne de l’électrocution en cas de défaut dans un appareil métallique ?</>,
            hint: <>Il est jaune et vert, et aucun courant n’y passe en fonctionnement normal.</>,
            answer: <>Le fil de terre : il relie la carcasse à la terre, le courant de fuite s’écoule vers la terre et le disjoncteur coupe le circuit.</>,
            accept: [...p3.exercises[3].accept, 'terre', 'la terre', 'fil de terre', 'le fil de terre', 'fils de terre'],
        },
        {
            n: 5,
            prompt: <>Un appareil de puissance <F>2200 W</F> est branché sous <F>220 V</F>. Quelle est l’intensité du courant, en ampères ?</>,
            hint: <><F>I = P/U</F></>,
            answer: (
                <>
                    <F>I = 2200/220 = 10 A</F>
                </>
            ),
            accept: p3.exercises[4].accept,
            target: p3.exercises[4].target,
        },
    ],
    examIncluded: p3.examIncluded,
    examLead: <>Le troisième chapitre figure dans la liste de l’examen de la classe de 9e selon la dernière liste officielle publiée.</>,
    caveat: <>Les sections de ce chapitre ne sont pas encore établies sur le document du Centre de recherche et de développement pédagogiques, qui ne présente que les titres des chapitres : elles demandent une relecture par un professeur.</>,
};
