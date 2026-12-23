import React from 'react';
import { F, Lesson } from '../lesson';
import { c4Figures } from './c4-figures';
import { c4 } from './c4';

/* French version of chemistry unit 4. The Arabic original is c4.tsx; the English version is c4.en.tsx. */

export const c4fr: Lesson = {
    title: 'L’électrochimie',
    fact: 'Chimie · Unité 4 · Électrochimie',
    intro:
        'Cette unité présente l’oxydation et la réduction, l’anode et la cathode d’une pile, le passage des électrons et le rôle du pont salin. Elle se termine par cinq exercices corrigés aussitôt.',
    figures: c4Figures,
    explain: [
        'L’oxydation est une perte d’électrons et la réduction un gain d’électrons ; les deux se produisent ensemble dans la même réaction.',
        <>Dans une pile, la réaction se produit d’elle-même et fournit un courant électrique : l’anode est l’électrode d’oxydation et la cathode l’électrode de réduction.</>,
        <>Dans la pile zinc-cuivre, le zinc s’oxyde à l’anode <F>Zn → Zn²⁺ + 2e⁻</F>, et les ions cuivre sont réduits à la cathode <F>Cu²⁺ + 2e⁻ → Cu</F>.</>,
        <>Les électrons passent dans le circuit extérieur du zinc vers le cuivre, ce qui fait circuler le courant ; le sens conventionnel du courant est l’inverse.</>,
        'Le pont salin transporte les ions entre les deux solutions pour maintenir l’équilibre électrique, ce qui permet à la réaction de continuer.',
    ],
    terms: [
        { name: 'L’oxydation', def: 'La perte d’électrons par un atome, un ion ou une molécule.' },
        { name: 'La réduction', def: 'Le gain d’électrons par un atome, un ion ou une molécule.' },
        { name: 'L’anode', def: 'L’électrode où se produit l’oxydation, et qui perd donc des électrons.' },
        { name: 'La cathode', def: 'L’électrode où se produit la réduction, et qui gagne donc des électrons.' },
        { name: 'La pile', def: 'Un montage qui transforme l’énergie chimique en énergie électrique, grâce à une réaction d’oxydoréduction spontanée.' },
        { name: 'Le pont salin', def: 'Un tube qui relie les deux solutions de la pile et laisse passer les ions pour maintenir l’équilibre électrique.' },
        { name: 'Le circuit extérieur', def: 'Le fil qui relie les deux électrodes, où les électrons passent de l’anode à la cathode.' },
    ],
    mistake: {
        wrong: (
            <>
                Croire que l’anode est toujours l’électrode positive, que les électrons vont de la cathode vers l’anode, ou confondre oxydation et réduction en disant que l’oxydation est un gain d’électrons.
            </>
        ),
        fix: (
            <>
                L’anode est l’électrode d’oxydation, où des électrons sont perdus, et la cathode l’électrode de réduction, où ils sont gagnés : ces noms désignent la réaction, pas la charge. Les électrons passent de l’anode à la cathode dans le circuit extérieur.
            </>
        ),
    },
    rules: [
        'L’oxydation est une perte d’électrons et la réduction un gain d’électrons ; l’une ne va pas sans l’autre.',
        'Dans une pile, la réaction se produit d’elle-même et fournit un courant continu tant qu’elle dure.',
        'L’anode est l’électrode d’oxydation et la cathode l’électrode de réduction ; ces noms dépendent de la réaction, pas de la charge.',
        <>
            Dans la pile zinc-cuivre, le zinc s’oxyde à l’anode :
            <span className="app-case"><span className="app-case-code">Zn → Zn²⁺ + 2e⁻</span><span className="app-case-text">oxydation du zinc, à l’anode.</span></span>
            <span className="app-case"><span className="app-case-code">Cu²⁺ + 2e⁻ → Cu</span><span className="app-case-text">réduction des ions cuivre, à la cathode.</span></span>
        </>,
        'Les électrons passent dans le circuit extérieur de l’anode (le zinc) vers la cathode (le cuivre), tandis que le sens conventionnel du courant est l’inverse.',
        'Le pont salin laisse passer les ions entre les deux solutions : il maintient l’équilibre électrique et la réaction se poursuit.',
    ],
    example: {
        prompt: (
            <>
                Dans une pile dont la première électrode est en zinc <F>(Zn)</F> et la seconde en cuivre <F>(Cu)</F>, les solutions contenant les ions <F>Zn²⁺</F> et <F>Cu²⁺</F>. Quelle électrode s’oxyde, où se produit la réduction, dans quel sens passent les électrons, et qu’observe-t-on sur les électrodes ?
            </>
        ),
        steps: [
            'Le zinc est chimiquement plus actif que le cuivre : c’est lui qui perd des électrons, donc qui s’oxyde.',
            <>L’électrode de zinc est donc l’anode, avec la réaction <F>Zn → Zn²⁺ + 2e⁻</F>.</>,
            <>L’électrode de cuivre est la cathode, avec la réduction <F>Cu²⁺ + 2e⁻ → Cu</F>.</>,
            'Les électrons passent dans le circuit extérieur du zinc vers le cuivre, et un courant circule dans le circuit.',
            'On observe que la lame de zinc s’use, car ses atomes passent en ions dans la solution, et que du cuivre se dépose sur la lame de cuivre.',
            'Le pont salin transporte les ions pour compenser l’accumulation des charges : les deux solutions restent équilibrées et la réaction continue.',
            'Vérification de l’équilibre : deux électrons sont perdus au zinc et gagnés au cuivre, le même nombre aux deux électrodes.',
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Dans la pile zinc-cuivre, quelle électrode s’oxyde ?</>,
            hint: <>Le métal le plus actif est celui qui perd des électrons.</>,
            answer: <>L’électrode de zinc, qui est l’anode, car le zinc perd des électrons et devient <F>Zn²⁺</F>.</>,
            accept: [...c4.exercises[0].accept, 'le zinc', 'zinc', 'anode', 'l’anode'],
        },
        {
            n: 2,
            prompt: <>Combien d’électrons un atome de zinc perd-il en s’oxydant en <F>Zn²⁺</F> ?</>,
            hint: <>Comparez la charge de l’atome et celle de l’ion.</>,
            answer: (
                <>
                    L’ion porte la charge <F>+2</F> : l’atome de zinc perd deux électrons, <F>Zn → Zn²⁺ + 2e⁻</F>.
                </>
            ),
            accept: c4.exercises[1].accept,
            target: c4.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>Où se produit la réduction dans une pile : à l’anode ou à la cathode ?</>,
            hint: <>La réduction est un gain d’électrons, et les électrons arrivent à la cathode.</>,
            answer: <>À la cathode, où les ions cuivre gagnent les électrons et se déposent en cuivre métal.</>,
            accept: [...c4.exercises[2].accept, 'cathode', 'la cathode', 'a la cathode'],
        },
        {
            n: 4,
            prompt: <>Dans quel sens les électrons passent-ils dans le circuit extérieur : du zinc vers le cuivre, ou du cuivre vers le zinc ?</>,
            hint: <>Les électrons sortent par l’électrode d’oxydation.</>,
            answer: <>Du zinc (l’anode) vers le cuivre (la cathode).</>,
            accept: [...c4.exercises[3].accept, 'du zinc vers le cuivre', 'zinc vers cuivre', 'from zinc to copper'],
        },
        {
            n: 5,
            prompt: <>L’oxydation : est-ce une perte d’électrons ou un gain d’électrons ?</>,
            hint: <>Rappelez-vous la réaction du zinc <F>Zn → Zn²⁺ + 2e⁻</F>.</>,
            answer: <>L’oxydation est une perte d’électrons, et la réduction un gain d’électrons.</>,
            accept: [...c4.exercises[4].accept, 'une perte', 'une perte d electrons', 'perte d electrons', 'loss of electrons'],
        },
    ],
    examIncluded: c4.examIncluded,
    examLead: <>La quatrième unité figure dans la liste de l’examen de la classe de 9e selon la dernière liste officielle publiée.</>,
    caveat: <>Les sections de cette unité sont tirées du document de chimie, à l’exclusion des parties suspendues qu’il indique.</>,
};
