import React from 'react';
import { F, Lesson } from '../lesson';
import { m6Figures } from './m6-figures';
import { m6 } from './m6';

/* French version of unit 6. Arabic original: m6.tsx. English version: m6.en.tsx.
   Accepted answers come from the Arabic exercise so the three languages agree. */

export const m6fr: Lesson = {
    title: 'Propriété de Thalès',
    fact: 'Mathématiques · Unité 6 · Propriété de Thalès',
    intro:
        'Cette unité présente la propriété de Thalès dans un triangle, sa réciproque qui permet de démontrer un parallélisme, et le calcul de longueurs inconnues par proportionnalité. Elle se termine par cinq exercices corrigés aussitôt.',
    figures: m6Figures,
    explain: [
        'La propriété de Thalès relie un parallélisme dans un triangle aux rapports de longueurs : le parallélisme entraîne l’égalité de trois rapports.',
        'Dans le triangle ABC, si M est sur [AB], N sur [AC] et (MN) parallèle à (BC), alors les trois rapports AM/AB, AN/AC et MN/BC sont égaux.',
        'La réciproque va dans l’autre sens : si les deux rapports portés sur les côtés sont égaux, pris dans le même ordre à partir du sommet, alors la droite qui joint les deux points est parallèle au troisième côté.',
        'Pour calculer une longueur inconnue, on écrit la proportion, puis on fait un produit en croix.',
        'L’ordre des points est une condition à ne pas oublier, surtout dans la réciproque : si un point est en dehors du segment, la figure change et le parallélisme n’est plus assuré.',
    ],
    terms: [
        { name: 'Rapport de deux segments', def: <>Le quotient de la longueur du premier segment par celle du second, par exemple <F>AM/AB</F>.</> },
        { name: 'Segments proportionnels', def: 'Des segments dont les longueurs vérifient des rapports égaux.' },
        { name: 'Droites parallèles', def: <>Deux droites qui ne se coupent jamais, notées <F>(MN) ∥ (BC)</F>.</> },
        { name: 'Propriété de Thalès', def: 'Si une droite est parallèle à un côté d’un triangle, elle découpe sur les deux autres côtés des segments proportionnels aux côtés entiers.' },
        { name: 'Réciproque de la propriété de Thalès', def: 'Si deux rapports égaux sont portés sur deux côtés d’un triangle, dans le même ordre à partir du sommet, alors la droite qui joint les deux points est parallèle au troisième côté.' },
        { name: 'Coefficient de réduction', sym: 'k', def: <>Le rapport entre une longueur du petit triangle et la longueur correspondante du grand triangle, <F>k = AM/AB</F>.</> },
        { name: 'Ordre des points', def: <>Le point <F>M</F> sur le segment <F>[AB]</F> et le point <F>N</F> sur <F>[AC]</F>, du même côté du sommet <F>A</F>.</> },
    ],
    mistake: {
        wrong: (
            <>
                Écrire le rapport à l’envers, par exemple <F>AB/AM</F> au lieu de <F>AM/AB</F>, ou mélanger les deux triangles en mettant une longueur du grand triangle
                au numérateur et une longueur du petit au dénominateur.
            </>
        ),
        fix: (
            <>
                Écrivez toujours le rapport à partir du même sommet : la distance au sommet au numérateur et la longueur entière au dénominateur, dans les deux rapports.
                Et vérifiez que les deux rapports sont égaux avant de conclure au parallélisme dans la réciproque.
            </>
        ),
    },
    rules: [
        <>Propriété de Thalès : dans le triangle <F>ABC</F>, si <F>M</F> est sur <F>[AB]</F>, <F>N</F> sur <F>[AC]</F> et <F>(MN) ∥ (BC)</F>, alors <F>AM/AB = AN/AC = MN/BC</F>.</>,
        <>Réciproque : si <F>M</F> est sur <F>[AB]</F>, <F>N</F> sur <F>[AC]</F> dans le même ordre à partir de <F>A</F>, et si <F>AM/AB = AN/AC</F>, alors <F>(MN) ∥ (BC)</F>.</>,
        <>Pour calculer une longueur inconnue, on écrit la proportion puis on utilise le produit en croix, par exemple <F>AN = AC × AM/AB</F>.</>,
        <>Le triangle <F>AMN</F> est une réduction du triangle <F>ABC</F> de coefficient <F>k = AM/AB</F> : chaque longueur vaut la longueur correspondante du grand triangle multipliée par <F>k</F>.</>,
        <>L’ordre des points est une condition de la réciproque : deux rapports égaux ne suffisent pas si l’un des points est en dehors du segment, car la configuration change.</>,
        <>Si des droites parallèles coupent deux droites sécantes, les longueurs des segments correspondants sur les deux sécantes sont proportionnelles.</>,
    ],
    example: {
        prompt: (
            <>
                Dans le triangle <F>ABC</F> : <F>AB = 6</F>, <F>AC = 9</F> et <span className="app-end"><F>BC = 12</F>.</span> Le point <F>M</F> est sur <F>[AB]</F> avec <F>AM = 4</F>, et le point <F>N</F> est sur <F>[AC]</F> avec <span className="app-end"><F>(MN) ∥ (BC)</F>.</span> Que valent <F>AN</F> et <F>MN</F> ? Et quel est le coefficient de réduction ?
            </>
        ),
        steps: [
            <>On commence par le rapport connu : <F>AM/AB = 4/6 = 2/3</F>.</>,
            <>D’après la propriété de Thalès : <F>AM/AB = AN/AC</F>, c’est-à-dire <F>2/3 = AN/9</F>.</>,
            <>Par produit en croix : <F>AN = 9 × 2/3 = 6</F>.</>,
            <>Avec le troisième rapport : <F>MN/BC = 2/3</F>, c’est-à-dire <F>MN/12 = 2/3</F>, d’où <F>MN = 12 × 2/3 = 8</F>.</>,
            <>Le coefficient de réduction est <F>k = 2/3</F> : en effet <F>6 × 2/3 = 4</F>, <F>9 × 2/3 = 6</F> et <F>12 × 2/3 = 8</F>, ce qui correspond aux longueurs calculées.</>,
            <>Dans l’autre sens : avec <F>AM = 4</F> et <F>AN = 5</F> on aurait <F>4/6 = 2/3</F> et <F>5/9</F>, deux rapports différents, donc on ne pourrait pas conclure au parallélisme.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Dans le triangle <F>ABC</F> : <F>AB = 6</F> et <span className="app-end"><F>AC = 9</F>.</span> <F>M</F> est sur <F>[AB]</F> avec <F>AM = 2</F>, et <span className="app-end"><F>(MN) ∥ (BC)</F>.</span> Combien vaut <F>AN</F> ?</>,
            hint: <>Écrivez <F>AM/AB = AN/AC</F> puis faites un produit en croix.</>,
            answer: <><F>AM/AB = 2/6 = 1/3</F>, et <F>AN = 9 × 1/3 = 3</F>.</>,
            accept: m6.exercises[0].accept,
            target: m6.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>Dans le triangle <F>ABC</F> : <F>AB = 8</F> et <span className="app-end"><F>BC = 12</F>.</span> <F>M</F> est sur <F>[AB]</F> avec <F>AM = 6</F>, et <span className="app-end"><F>(MN) ∥ (BC)</F>.</span> Combien vaut <F>MN</F> ?</>,
            hint: <>Le rapport <F>AM/AB</F> vaut <F>6/8</F>, et c’est aussi <F>MN/BC</F>.</>,
            answer: <><F>AM/AB = 6/8 = 3/4</F>, et <F>MN = 12 × 3/4 = 9</F>.</>,
            accept: m6.exercises[1].accept,
            target: m6.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>Dans le triangle <F>ABC</F> : <F>AB = 5</F> et <span className="app-end"><F>AC = 7</F>.</span> <F>M</F> est sur <F>[AB]</F> avec <F>AM = 2,5</F>, et <F>N</F> est sur <F>[AC]</F> avec <span className="app-end"><F>AN = 3,5</F>.</span> A-t-on <F>(MN) ∥ (BC)</F> ?</>,
            hint: <>Calculez les deux rapports et comparez-les.</>,
            answer: <><F>AM/AB = 2,5/5 = 0,5</F> et <span className="app-end"><F>AN/AC = 3,5/7 = 0,5</F>.</span> Les rapports sont égaux et les points sont dans l’ordre, donc la réciproque donne <span className="app-end"><F>(MN) ∥ (BC)</F>.</span></>,
            accept: m6.exercises[2].accept,
            target: m6.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>Dans le triangle <F>ABC</F> : <F>AB = 4</F> et <span className="app-end"><F>AC = 6</F>.</span> <F>M</F> est sur <F>[AB]</F> avec <F>AM = 3</F>, et <F>N</F> est sur <F>[AC]</F> avec <span className="app-end"><F>AN = 4</F>.</span> A-t-on <F>(MN) ∥ (BC)</F> ?</>,
            hint: <>Comparez <F>3/4</F> avec <F>4/6</F>.</>,
            answer: <><F>AM/AB = 3/4 = 0,75</F> et <span className="app-end"><F>AN/AC = 4/6 ≈ 0,67</F>.</span> Les rapports sont différents, donc les droites ne sont pas parallèles.</>,
            accept: m6.exercises[3].accept,
            target: m6.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>Dans le triangle <F>ABC</F> : <F>AB = 5</F> et <span className="app-end"><F>BC = 10</F>.</span> <F>M</F> est sur <F>[AB]</F> avec <F>AM = 3</F>, et <span className="app-end"><F>(MN) ∥ (BC)</F>.</span> Combien vaut <F>MN</F> ?</>,
            hint: <>Le rapport <F>3/5</F> est le même que <F>MN/10</F>.</>,
            answer: <><F>AM/AB = 3/5</F>, et <F>MN = 10 × 3/5 = 6</F>.</>,
            accept: m6.exercises[4].accept,
            target: m6.exercises[4].target,
        },
    ],
    examIncluded: m6.examIncluded,
    examLead: <>La sixième unité figure au programme de l’examen de la classe de 9e selon la dernière liste officielle publiée.</>,
};
