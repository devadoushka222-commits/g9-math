import React from 'react';
import { F, Lesson } from '../lesson';
import { m10Figures } from './m10-figures';
import { m10 } from './m10';

/* French version of unit 10. Arabic original: m10.tsx. English version: m10.en.tsx.
   Accepted answers come from the Arabic exercise so the three languages agree. */

export const m10fr: Lesson = {
    title: 'Translations et vecteurs',
    fact: 'Mathématiques · Unité 10 · Translations et vecteurs',
    intro:
        'Cette unité présente le vecteur et la translation, l’égalité de deux vecteurs et leur somme, ainsi que les coordonnées d’un vecteur dans un repère. Elle se termine par cinq exercices corrigés aussitôt.',
    figures: m10Figures,
    explain: [
        'Un vecteur a une origine et une extrémité, et il est décrit par sa direction, son sens et sa longueur : on l’écrit AB, de A vers B.',
        'Deux vecteurs sont égaux s’ils ont la même longueur, la même direction et le même sens, même s’ils sont placés ailleurs sur la figure.',
        'Une translation est un déplacement qui envoie chaque point par le même vecteur : elle conserve les longueurs, le parallélisme et les angles.',
        'On additionne deux vecteurs qui se suivent avec la relation de Chasles : AB + BC = AC, où le point intermédiaire disparaît.',
        'Dans un repère, les coordonnées du vecteur AB sont (x_B − x_A ; y_B − y_A), et l’image de M(x ; y) par la translation de vecteur u(a ; b) est M′(x + a ; y + b).',
    ],
    terms: [
        { name: 'Vecteur', sym: 'AB', def: <>Objet défini par une origine <F>A</F> et une extrémité <F>B</F>, avec une direction, un sens et une longueur.</> },
        { name: 'Longueur d’un vecteur', sym: 'AB', def: <>La distance entre son origine et son extrémité, c’est-à-dire la longueur du segment <span className="app-end"><F>[AB]</F>.</span></> },
        { name: 'Translation', def: <>Transformation qui envoie chaque point <F>M</F> sur un point <F>M′</F> tel que <F>MM′ = u</F>, où <F>u</F> est un vecteur fixé.</> },
        { name: 'Vecteur de la translation', sym: 'u', def: 'Le vecteur qui définit la translation : sa direction, son sens et sa longueur.' },
        { name: 'Égalité de deux vecteurs', def: <><F>AB = CD</F> lorsque les deux vecteurs ont la même longueur, la même direction et le même sens.</> },
        { name: 'Relation de Chasles', def: <>Pour trois points <F>A</F>, <F>B</F> et <F>C</F> : <F>AB + BC = AC</F></> },
        { name: 'Vecteur opposé', def: <><F>−AB = BA</F> : même direction et même longueur, mais sens contraire.</> },
        { name: 'Coordonnées d’un vecteur', def: <>Si <F>A(x_A ; y_A)</F> et <F>B(x_B ; y_B)</F>, alors <F>AB(x_B − x_A ; y_B − y_A)</F></> },
    ],
    mistake: {
        wrong: (
            <>
                Confondre un vecteur et un segment et croire que <F>AB</F> et <F>BA</F> sont le même vecteur, soustraire les coordonnées au lieu de les additionner
                pour l’image d’un point, ou écrire les coordonnées du vecteur dans l’ordre inverse, <F>(x_A − x_B ; y_A − y_B)</F>.
            </>
        ),
        fix: (
            <>
                Un vecteur a un sens : <F>AB ≠ BA</F>, et l’opposé de <F>AB</F> est <F>BA</F>. Les coordonnées d’un vecteur sont extrémité moins origine,
                tandis que l’image d’un point par une translation s’obtient en ajoutant : <F>M′(x + a ; y + b)</F>.
            </>
        ),
    },
    rules: [
        <>Une translation conserve les longueurs, le parallélisme et les angles, et transforme une droite en une droite qui lui est parallèle.</>,
        <>Si <F>M′</F> est l’image de <F>M</F> par la translation de vecteur <F>u</F>, alors <F>MM′ = u</F> ; chaque point a son image par ce même vecteur.</>,
        <><F>AB = CD</F> équivaut à dire que le quadrilatère <F>ABDC</F> est un parallélogramme, donc que <F>[AB]</F> et <F>[CD]</F> sont parallèles et de même longueur.</>,
        <>Relation de Chasles : <F>AB + BC = AC</F>, qui sert à additionner deux vecteurs qui se suivent.</>,
        <>Les coordonnées du vecteur <F>AB</F> sont la différence entre celles de son extrémité et celles de son origine : <F>(x_B − x_A ; y_B − y_A)</F></>,
        <>L’image du point <F>M(x ; y)</F> par la translation de vecteur <F>u(a ; b)</F> est le point <F>M′(x + a ; y + b)</F></>,
        <>Une translation ne change pas la direction : l’image d’une droite est une droite parallèle, et l’image d’un segment est un segment de même longueur.</>,
    ],
    example: {
        prompt: (
            <>
                Dans un repère, <F>A(1 ; 2)</F> et <span className="app-end"><F>B(4 ; 3)</F>.</span> Soit <F>u = AB</F>, et <span className="app-end"><F>M(2 ; 0)</F>.</span> Quelles sont les coordonnées du vecteur <F>u</F> ? Quelle est l’image de <F>M</F> par la translation de vecteur <F>u</F> ? Et celle de <F>A</F> ?
            </>
        ),
        steps: [
            <>On calcule les coordonnées du vecteur : <F>AB(4 − 1 ; 3 − 2) = AB(3 ; 1)</F></>,
            <>La translation décale donc chaque point de <F>3</F> en abscisse et de <F>1</F> en ordonnée.</>,
            <>L’image de <F>M(2 ; 0)</F> est <F>M′(2 + 3 ; 0 + 1) = M′(5 ; 1)</F></>,
            <>Vérification : <F>MM′(5 − 2 ; 1 − 0) = MM′(3 ; 1)</F>, qui vaut bien <F>u</F> : l’image est correcte.</>,
            <>L’image de <F>A</F> par la même translation est le point <F>A′</F> tel que <F>AA′ = AB</F> : c’est donc <F>B</F> lui-même.</>,
            <>Et par la relation de Chasles : <F>AB + BM′ = AM′</F>, les points vérifient la même somme.</>,
            <>Si <F>C(1 ; 5)</F>, son image est <F>C′(1 + 3 ; 5 + 1) = C′(4 ; 6)</F></>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Si <F>A(2 ; 1)</F> et <F>B(5 ; 5)</F>, quelle est l’abscisse du vecteur <F>AB</F> ?</>,
            hint: <>L’abscisse du vecteur est <F>x_B − x_A</F>.</>,
            answer: <><F>AB(5 − 2 ; 5 − 1) = AB(3 ; 4)</F> : l’abscisse est <F>3</F> et l’ordonnée <F>4</F>.</>,
            accept: m10.exercises[0].accept,
            target: m10.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>Le point <F>M(1 ; 2)</F> et la translation de vecteur <span className="app-end"><F>u(2 ; 3)</F>.</span> Quelle est l’ordonnée de l’image de <F>M</F> ?</>,
            hint: <>Ajoutez l’ordonnée <F>2</F> et l’ordonnée <span className="app-end"><F>3</F>.</span></>,
            answer: <><F>M′(1 + 2 ; 2 + 3) = M′(3 ; 5)</F> : l’ordonnée est <F>5</F>.</>,
            accept: m10.exercises[1].accept,
            target: m10.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>D’après la relation de Chasles, quel vecteur est égal à <F>AB + BC</F> ?</>,
            hint: <>L’extrémité du premier vecteur est l’origine du second.</>,
            answer: <><F>AB + BC = AC</F>, car les deux points intermédiaires s’annulent.</>,
            accept: m10.exercises[2].accept,
            target: m10.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>Si <F>AB = CD</F>, quelle est la nature du quadrilatère <F>ABDC</F> ?</>,
            hint: <>Deux segments parallèles et de même longueur.</>,
            answer: <>Le quadrilatère <F>ABDC</F> est un parallélogramme, car ses côtés <F>[AB]</F> et <F>[CD]</F> sont parallèles et de même longueur.</>,
            accept: m10.exercises[3].accept,
            target: m10.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>Quel est le vecteur opposé au vecteur <F>AB</F> ?</>,
            hint: <>Le sens s’inverse, et l’origine devient l’extrémité.</>,
            answer: <><F>−AB = BA</F> : même direction et même longueur, mais sens contraire.</>,
            accept: m10.exercises[4].accept,
            target: m10.exercises[4].target,
        },
    ],
    examIncluded: m10.examIncluded,
    examLead: <>La dixième unité ne figure pas dans la liste de l’examen du brevet, d’après la dernière liste officielle publiée.</>,
};
