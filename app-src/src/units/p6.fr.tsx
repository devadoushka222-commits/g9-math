import React from 'react';
import { F, Lesson } from '../lesson';
import { p6Figures } from './p6-figures';
import { p6 } from './p6';

/* French version of physics unit 6. The Arabic original is p6.tsx; the English version is p6.en.tsx. */

export const p6fr: Lesson = {
    title: 'Les lentilles',
    fact: 'Physique · Chapitre 6 · Les lentilles',
    intro:
        'Ce chapitre présente la lentille convergente et la lentille divergente, le centre optique, l’axe optique, le foyer et la distance focale, et la formation de l’image par une lentille convergente. Il se termine par cinq exercices corrigés aussitôt.',
    figures: p6Figures,
    explain: [
        'Une lentille est un corps transparent limité par deux surfaces sphériques ; elle est soit convergente, plus épaisse au centre, soit divergente, plus mince au centre.',
        <>Le centre optique <F>O</F> est le centre de la lentille, l’axe optique est la droite perpendiculaire à la lentille qui passe par ce centre, et les rayons qui passent par <F>O</F> ne sont pas déviés.</>,
        <>Le foyer <F>F</F> est le point où se rassemblent les rayons incidents parallèles à l’axe optique d’une lentille convergente, et la distance focale <F>f</F> est la distance entre <F>O</F> et <F>F</F>.</>,
        'Pour construire l’image avec une lentille convergente, on trace deux rayons : l’un parallèle à l’axe optique, qui émerge en passant par le foyer, et l’autre passant par le centre optique, qui n’est pas dévié ; ils se croisent au point image.',
        'Si l’objet est plus loin que le foyer, l’image est réelle et renversée, et peut être reçue sur un écran ; s’il est au foyer, les rayons émergent parallèles et aucune image ne se forme.',
    ],
    terms: [
        { name: 'La lentille', def: 'Corps transparent limité par au moins deux surfaces sphériques, qui modifie la marche des rayons lumineux qui la traversent.' },
        { name: 'Lentille convergente', def: 'Lentille plus épaisse au centre qu’au bord ; elle rassemble les rayons parallèles en un seul point.' },
        { name: 'Lentille divergente', def: 'Lentille plus mince au centre qu’au bord ; elle écarte les rayons parallèles.' },
        { name: 'Le centre optique', sym: 'O', def: 'Le centre de la lentille ; les rayons qui le traversent ne sont pas déviés.' },
        { name: 'L’axe optique', def: <>La droite perpendiculaire à la lentille qui passe par son centre optique <F>O</F>.</> },
        { name: 'Le foyer', sym: 'F', def: 'Le point où se rassemblent les rayons incidents parallèles à l’axe optique d’une lentille convergente.' },
        { name: 'La distance focale', sym: 'f', def: <>La distance entre le centre optique <F>O</F> et le foyer <F>F</F>, en mètres ou en centimètres.</> },
        { name: 'Image réelle', def: 'Image formée par la rencontre des rayons eux-mêmes après la lentille ; elle peut être reçue sur un écran.' },
    ],
    mistake: {
        wrong: (
            <>
                Croire que les rayons passant par le centre optique sont déviés, que l’image réelle ne peut pas être reçue sur un écran, ou placer le foyer sur le bord de la lentille au lieu de l’axe optique.
            </>
        ),
        fix: (
            <>
                Le rayon qui passe par le centre optique <F>O</F> poursuit sa route sans déviation, et une image réelle se forme par la rencontre des rayons eux-mêmes et peut être reçue sur un écran. Le foyer se trouve sur l’axe optique, à une distance <F>f</F> de <F>O</F>, et non sur le bord de la lentille.
            </>
        ),
    },
    rules: [
        <>Une lentille convergente est plus épaisse au centre ; elle rassemble les rayons parallèles en son foyer <F>F</F>.</>,
        'Une lentille divergente est plus mince au centre ; elle écarte les rayons incidents parallèles.',
        <>Le rayon qui passe par le centre optique <F>O</F> n’est pas dévié, et le rayon parallèle à l’axe optique émerge de la lentille convergente en passant par le foyer.</>,
        'La distance focale est la distance entre le centre optique et le foyer ; plus elle est petite, plus la lentille rassemble fortement les rayons.',
        <>Si l’objet est à une distance supérieure à la distance focale, la lentille convergente donne une image réelle et renversée, que l’on peut recevoir sur un écran.</>,
        <>Si l’objet est au foyer <F>F</F>, les rayons émergent parallèles et aucune image ne se forme.</>,
        'Plus l’objet s’éloigne de la lentille, plus l’image se rapproche du foyer et devient petite.',
    ],
    example: {
        prompt: (
            <>
                Une lentille convergente a une distance focale de <F>10 cm</F>, et une bougie est placée sur l’axe optique à <F>30 cm</F> de son centre optique. Comment construit-on l’image, et quelles sont ses propriétés ?
            </>
        ),
        steps: [
            <>On trace l’axe optique et la lentille, et on place le centre optique <F>O</F> et les deux foyers à <F>10 cm</F> de <F>O</F> sur l’axe.</>,
            'On trace un rayon partant du sommet de la bougie et parallèle à l’axe optique ; après la lentille, il passe par le foyer.',
            <>On trace un second rayon partant du sommet de la bougie et passant par le centre optique <F>O</F> ; ce rayon n’est pas dévié.</>,
            'Les deux rayons se croisent après la lentille en un point : c’est l’image du sommet de la bougie.',
            'L’image est réelle, car les rayons se croisent réellement après la lentille, et elle peut être reçue sur un écran.',
            'L’image est renversée, car les deux rayons se sont croisés avant de s’éloigner de l’axe optique.',
            'L’image est plus petite que la bougie, car celle-ci est placée à trois fois la distance focale.',
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Une lentille est plus épaisse au centre qu’au bord : est-elle convergente ou divergente ?</>,
            hint: <>Le centre épais rassemble les rayons.</>,
            answer: <>Convergente, car un centre plus épais rassemble les rayons parallèles au foyer.</>,
            accept: [...p6.exercises[0].accept, 'convergente', 'la convergente'],
        },
        {
            n: 2,
            prompt: <>Où se rassemblent les rayons incidents parallèles à l’axe optique d’une lentille convergente ?</>,
            hint: <>Le point où ces rayons se rassemblent porte un nom particulier.</>,
            answer: <>Au foyer <F>F</F>, situé sur l’axe optique à une distance <F>f</F> du centre optique.</>,
            accept: [...p6.exercises[1].accept, 'foyer', 'au foyer', 'le foyer', 'foyers'],
        },
        {
            n: 3,
            prompt: <>Le rayon qui passe par le centre optique <F>O</F> de la lentille : est-il dévié ?</>,
            hint: <>Le centre optique est un point particulier de la lentille.</>,
            answer: <>Non, il poursuit sa route sans déviation.</>,
            accept: [...p6.exercises[2].accept, 'non', 'non il ne devie pas', 'pas devie', 'il ne devie pas', 'no'],
        },
        {
            n: 4,
            prompt: <>Un objet est placé au foyer d’une lentille convergente. Se forme-t-il une image ?</>,
            hint: <>Dans ce cas les rayons émergent parallèles.</>,
            answer: <>Aucune image ne se forme, car les rayons émergent parallèles et ne se croisent pas.</>,
            accept: [...p6.exercises[3].accept, 'non', 'non aucune', 'aucune', 'aucune image', 'no'],
        },
        {
            n: 5,
            prompt: <>Une image que l’on peut recevoir sur un écran : est-elle réelle ou virtuelle ?</>,
            hint: <>L’écran reçoit les rayons eux-mêmes.</>,
            answer: <>Réelle, car les rayons se croisent réellement au point image.</>,
            accept: [...p6.exercises[4].accept, 'reelle', 'la reelle', 'réelle'],
        },
    ],
    examIncluded: p6.examIncluded,
    examLead: <>Le sixième chapitre n’est pas dans la liste de l’examen de la classe de 9e selon la dernière liste officielle publiée.</>,
    caveat: <>Les sections de ce chapitre ne sont pas encore établies sur le document du Centre de recherche et de développement pédagogiques, qui ne présente que les titres des chapitres : elles demandent une relecture par un professeur. La partie 3 de ce chapitre (divergence de la lentille mince) est exclue.</>,
};
