import React from 'react';
import { F, Lesson } from '../lesson';
import { m7Figures } from './m7-figures';
import { m7 } from './m7';

/* French version of unit 7. Arabic original: m7.tsx. English version: m7.en.tsx.
   Accepted answers come from the Arabic exercise so the three languages agree. */

export const m7fr: Lesson = {
    title: 'Géométrie analytique',
    fact: 'Mathématiques · Unité 7 · Géométrie analytique',
    intro:
        'Cette unité présente l’équation d’une droite passant par un point dont on connaît le coefficient directeur, la longueur d’un segment dans un repère orthonormé et le milieu d’un segment. Elle se termine par cinq exercices corrigés aussitôt.',
    figures: m7Figures,
    explain: [
        'La géométrie analytique traite les problèmes de géométrie par le calcul : chaque point a deux coordonnées, et les figures deviennent des nombres sur lesquels on peut calculer.',
        'À partir de deux points on calcule la longueur avec une racine carrée, le milieu avec la moyenne des coordonnées, et le coefficient directeur avec la différence des ordonnées divisée par celle des abscisses.',
        'L’équation d’une droite s’écrit à partir d’un point et du coefficient directeur : y = m(x − xA) + yA, puis on développe pour obtenir la forme y = mx + p.',
        'Pour savoir si un point appartient à une droite, on remplace son abscisse dans l’équation et on compare le résultat à son ordonnée : si les deux sont égaux, le point est sur la droite.',
        'Les longueurs donnent la nature du triangle : la réciproque de Pythagore révèle l’angle droit, et deux longueurs égales révèlent un triangle isocèle.',
    ],
    terms: [
        { name: 'Repère orthonormé', def: <>Deux axes perpendiculaires, avec l’origine <F>O</F> et la même unité sur les deux axes.</> },
        { name: 'Coordonnées d’un point', def: <>Le couple <F>(x ; y)</F> qui repère la position du point dans le repère.</> },
        { name: 'Coefficient directeur', sym: 'm', def: 'Un nombre qui mesure l’inclinaison de la droite par rapport à l’axe des abscisses.' },
        { name: 'Équation d’une droite', def: <>La forme <F>y = mx + p</F> que vérifient tous les points de la droite.</> },
        { name: 'Longueur d’un segment', def: <>La distance entre les deux extrémités du segment ; dans un repère orthonormé elle se calcule par la racine carrée de la somme des carrés des différences de coordonnées.</> },
        { name: 'Milieu d’un segment', def: <>Le point <F>I</F> qui partage <F>[AB]</F> en deux segments égaux.</> },
        { name: 'Appartenance à une droite', def: <>Dire qu’un point appartient à une droite signifie que ses coordonnées vérifient l’équation de cette droite.</> },
    ],
    mistake: {
        wrong: (
            <>
                Oublier la racine carrée et rester au carré, soustraire les coordonnées dans l’ordre inverse ce qui donne un signe faux pour le coefficient directeur,
                ou remplacer l’ordonnée à la place de l’abscisse en testant l’appartenance d’un point.
            </>
        ),
        fix: (
            <>
                Écrivez la formule avant de remplacer, soustrayez toujours « le deuxième moins le premier » au numérateur comme au dénominateur, et n’oubliez pas la racine
                carrée pour une longueur. Pour tester l’appartenance, remplacez l’abscisse puis comparez à l’ordonnée.
            </>
        ),
    },
    rules: [
        <>L’équation de la droite de coefficient directeur <F>m</F> qui passe par <F>A(xA ; yA)</F> est <F>y = m(x − xA) + yA</F>, que l’on développe en <F>y = mx + p</F>.</>,
        <>Dans un repère orthonormé, la longueur du segment <F>[AB]</F> est <F>AB = √((xB − xA)² + (yB − yA)²)</F>.</>,
        <>Le milieu de <F>[AB]</F> est le point <F>I</F> de coordonnées <F>((xA + xB)/2 ; (yA + yB)/2)</F>.</>,
        <>Un point appartient à une droite si ses coordonnées vérifient son équation, et il n’y appartient pas sinon.</>,
        <>Le coefficient directeur de la droite qui passe par deux points connus est <F>m = (yB − yA)/(xB − xA)</F>, avec <F>xA ≠ xB</F>.</>,
        <>Les longueurs donnent la nature du triangle : si <F>AB² = AC² + BC²</F> il est rectangle en <F>C</F>, et s’il a deux côtés égaux il est isocèle.</>,
    ],
    example: {
        prompt: (
            <>
                Dans un repère orthonormé, <F>A(1 ; 2)</F> et <span className="app-end"><F>B(4 ; 6)</F>.</span> Quelle est la longueur <F>[AB]</F> ? Quel est son milieu ? Quelle est l’équation de la droite <F>(AB)</F> ? Et le point <F>B</F> appartient-il à la droite qui passe par <F>A</F> avec le coefficient directeur <F>2</F> ?
            </>
        ),
        steps: [
            <>Longueur <F>[AB]</F> : <F>AB = √((4 − 1)² + (6 − 2)²) = √(9 + 16) = √25 = 5</F>.</>,
            <>Milieu de <F>[AB]</F> : <F>I((1 + 4)/2 ; (2 + 6)/2)</F>, soit <F>I(2.5 ; 4)</F>.</>,
            <>Coefficient directeur de <F>(AB)</F> : <F>m = (6 − 2)/(4 − 1) = 4/3</F>.</>,
            <>Équation de <F>(AB)</F> avec le point <F>A</F> : <F>y = (4/3)(x − 1) + 2</F>.</>,
            <>Après développement : <F>y = (4/3)x − 4/3 + 2 = (4/3)x + 2/3</F>.</>,
            <>On vérifie avec <F>B</F> : <F>(4/3) × 4 + 2/3 = 16/3 + 2/3 = 18/3 = 6</F>, c’est bien l’ordonnée de <F>B</F>, le calcul est juste.</>,
            <>La droite qui passe par <F>A</F> avec le coefficient directeur <F>2</F> : <span className="app-end"><F>y = 2(x − 1) + 2 = 2x</F>.</span> Pour <F>x = 4</F> on trouve <F>y = 8</F>, et <F>8 ≠ 6</F>, donc <F>B</F> n’y appartient pas.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Quelle est la longueur du segment <F>[AB]</F> avec <F>A(0 ; 0)</F> et <F>B(3 ; 4)</F> ?</>,
            hint: <>Remplacez dans la formule de la longueur : le carré de la différence des abscisses plus le carré de la différence des ordonnées, puis la racine.</>,
            answer: <><F>AB = √(3² + 4²) = √(9 + 16) = √25 = 5</F>.</>,
            accept: m7.exercises[0].accept,
            target: m7.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>Quelle est la longueur du segment <F>[AB]</F> avec <F>A(1 ; 1)</F> et <F>B(4 ; 5)</F> ?</>,
            hint: <>La différence des abscisses est <F>3</F>, celle des ordonnées est <F>4</F>.</>,
            answer: <><F>AB = √((4 − 1)² + (5 − 1)²) = √(9 + 16) = √25 = 5</F>.</>,
            accept: m7.exercises[1].accept,
            target: m7.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>Quelle est l’abscisse du milieu du segment <F>[AB]</F> avec <F>A(2 ; 3)</F> et <F>B(6 ; 7)</F> ? Écrivez seulement le nombre.</>,
            hint: <>L’abscisse du milieu est la moitié de la somme des abscisses.</>,
            answer: <>L’abscisse du milieu est <F>(2 + 6)/2 = 4</F>, son ordonnée <F>(3 + 7)/2 = 5</F>, donc le milieu est <F>(4 ; 5)</F>.</>,
            accept: m7.exercises[2].accept,
            target: m7.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>Une droite de coefficient directeur <F>3</F> passe par le point <span className="app-end"><F>A(2 ; 1)</F>.</span> Quelle est la valeur de <F>p</F> dans son équation <F>y = 3x + p</F> ?</>,
            hint: <>Utilisez <F>y = m(x − xA) + yA</F> puis développez.</>,
            answer: <><F>y = 3(x − 2) + 1 = 3x − 6 + 1 = 3x − 5</F>, donc <F>p = −5</F>.</>,
            accept: m7.exercises[3].accept,
            target: m7.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>La droite qui passe par <F>A(2 ; 5)</F> a pour coefficient directeur <span className="app-end"><F>−1</F>.</span> Le point <F>B(4 ; 3)</F> lui appartient-il ?</>,
            hint: <>Écrivez d’abord l’équation, puis remplacez l’abscisse de <F>B</F> et comparez à l’ordonnée.</>,
            answer: <>L’équation est <span className="app-end"><F>y = −(x − 2) + 5 = −x + 7</F>.</span> Pour <F>x = 4</F> on trouve <F>y = 3</F>, qui est l’ordonnée de <F>B</F>, donc le point appartient à la droite.</>,
            accept: m7.exercises[4].accept,
            target: m7.exercises[4].target,
        },
    ],
    examIncluded: m7.examIncluded,
    examLead: <>La septième unité figure au programme de l’examen de la classe de 9e selon la dernière liste officielle publiée.</>,
};
