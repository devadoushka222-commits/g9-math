import React from 'react';
import { F, Lesson } from '../lesson';
import { m5Figures } from './m5-figures';
import { m5 } from './m5';

/* French version of unit 5. Arabic original: m5.tsx. English version: m5.en.tsx.
   Accepted answers come from the Arabic exercise so the three languages agree. */

export const m5fr: Lesson = {
    title: 'Droites dans un repère',
    fact: 'Mathématiques · Unité 5 · Droites dans un repère',
    intro:
        'Cette unité présente l’équation d’une droite dans un repère, le coefficient directeur et l’ordonnée à l’origine, puis les conditions de parallélisme et de perpendicularité. Elle se termine par cinq exercices corrigés aussitôt.',
    figures: m5Figures,
    explain: [
        'Dans un repère, une droite est décrite par une équation qui relie l’abscisse x et l’ordonnée y : tout point de la droite vérifie l’équation, et tout point qui la vérifie appartient à la droite.',
        'La forme la plus courante est y = mx + p : le nombre m est le coefficient directeur, c’est-à-dire l’inclinaison de la droite, et p est l’ordonnée du point où la droite coupe l’axe des ordonnées.',
        'Si la droite passe par l’origine O, alors p = 0 et l’équation devient y = mx : c’est la proportionnalité étudiée dans l’unité précédente.',
        'On calcule le coefficient directeur à partir de deux points : la différence des ordonnées divisée par la différence des abscisses, et ce nombre est le même sur toute la droite.',
        'Deux droites parallèles ont le même coefficient directeur, et deux droites perpendiculaires ont un produit de coefficients directeurs égal à −1. Une droite parallèle à l’axe des ordonnées a pour équation x = c et son coefficient directeur n’est pas défini.',
    ],
    terms: [
        { name: 'Repère orthonormé', def: <>Deux axes perpendiculaires qui se coupent à l’origine <F>O</F>, avec la même unité sur les deux axes.</> },
        { name: 'Axe des abscisses', def: 'L’axe horizontal, sur lequel on lit l’abscisse.' },
        { name: 'Axe des ordonnées', def: 'L’axe vertical, sur lequel on lit l’ordonnée.' },
        { name: 'Coordonnées d’un point', def: <>Le couple <F>(x ; y)</F> : l’abscisse <F>x</F> puis l’ordonnée <span className="app-end"><F>y</F>.</span></> },
        { name: 'Équation d’une droite', def: <>Une relation entre <F>x</F> et <F>y</F> que vérifient tous les points de la droite, et eux seuls.</> },
        { name: 'Coefficient directeur', sym: 'm', def: 'Un nombre qui mesure l’inclinaison de la droite par rapport à l’axe des abscisses. On l’appelle aussi pente.' },
        { name: 'Ordonnée à l’origine', sym: 'p', def: 'L’ordonnée du point où la droite coupe l’axe des ordonnées.' },
    ],
    mistake: {
        wrong: (
            <>
                Confondre le coefficient directeur et l’ordonnée à l’origine, calculer le coefficient à l’envers en divisant la différence des abscisses
                par celle des ordonnées, ou croire que toute droite passe par l’origine.
            </>
        ),
        fix: (
            <>
                Le coefficient directeur est la différence des ordonnées divisée par la différence des abscisses, et <F>p</F> est l’ordonnée du point où
                la droite coupe l’axe des ordonnées. Pour vérifier, remplacez les coordonnées d’un point de la droite dans l’équation : si l’égalité est
                fausse, l’équation est fausse.
            </>
        ),
    },
    rules: [
        <>Toute droite non parallèle à l’axe des ordonnées a une équation de la forme <F>y = mx + p</F>, où <F>m</F> est le coefficient directeur et <F>p</F> l’ordonnée à l’origine.</>,
        <>Le coefficient directeur de la droite qui passe par <F>A(xA ; yA)</F> et <F>B(xB ; yB)</F>, avec <F>xA ≠ xB</F>, est <F>m = (yB − yA)/(xB − xA)</F>.</>,
        <>Une droite parallèle à l’axe des ordonnées a pour équation <F>x = c</F> ; une droite parallèle à l’axe des abscisses a pour équation <F>y = c</F> et son coefficient directeur est nul.</>,
        <>Deux droites non parallèles à l’axe des ordonnées sont parallèles si et seulement si elles ont le même coefficient directeur, c’est-à-dire <F>m = m′</F>.</>,
        <>Deux droites sont perpendiculaires si et seulement si le produit de leurs coefficients directeurs vaut <F>−1</F>, c’est-à-dire <F>m × m′ = −1</F>.</>,
        <>Pour déterminer <F>p</F>, on remplace les coordonnées d’un point de la droite dans l’équation <F>y = mx + p</F>, puis on résout l’équation en <span className="app-end"><F>p</F>.</span></>,
    ],
    example: {
        prompt: (
            <>
                Dans un repère orthonormé, <F>A(2 ; 1)</F> et <span className="app-end"><F>B(6 ; 5)</F>.</span> Quelle est l’équation de la droite <F>(AB)</F> ? Le point <F>C(9 ; 8)</F> lui appartient-il ? Et quelle est l’équation de la droite qui passe par <F>A</F> et qui est perpendiculaire à <F>(AB)</F> ?
            </>
        ),
        steps: [
            <>On calcule le coefficient directeur : <F>m = (5 − 1)/(6 − 2) = 4/4 = 1</F>.</>,
            <>L’équation est donc de la forme <F>y = x + p</F> ; on remplace par les coordonnées de <F>A</F> : <F>1 = 2 + p</F>, d’où <F>p = −1</F>.</>,
            <>L’équation de <F>(AB)</F> est <F>y = x − 1</F>.</>,
            <>On vérifie avec <F>B</F> : <F>6 − 1 = 5</F>, c’est bien l’ordonnée de <F>B</F>, le calcul est juste.</>,
            <>On vérifie avec <F>C(9 ; 8)</F> : <F>9 − 1 = 8</F>, donc <F>C</F> appartient à la droite.</>,
            <>La perpendiculaire à <F>(AB)</F> a un coefficient directeur <F>m′</F> tel que <F>1 × m′ = −1</F>, donc <F>m′ = −1</F>.</>,
            <>Son équation est <F>y = −x + p</F> ; en remplaçant par <F>A</F> : <F>1 = −2 + p</F>, d’où <F>p = 3</F>, et l’équation est <F>y = −x + 3</F>.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Quel est le coefficient directeur de la droite d’équation <F>y = 3x − 5</F> ?</>,
            hint: <>Dans la forme <F>y = mx + p</F>, le nombre qui multiplie <F>x</F> est le coefficient directeur.</>,
            answer: <>L’équation est de la forme <F>y = mx + p</F>, donc le coefficient directeur est <F>m = 3</F> et l’ordonnée à l’origine <F>p = −5</F>.</>,
            accept: m5.exercises[0].accept,
            target: m5.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>Quel est le coefficient directeur de la droite <F>(AB)</F> avec <F>A(1 ; 4)</F> et <F>B(3 ; 10)</F> ?</>,
            hint: <>Utilisez <F>m = (yB − yA)/(xB − xA)</F>.</>,
            answer: <><F>m = (10 − 4)/(3 − 1) = 6/2 = 3</F>.</>,
            accept: m5.exercises[1].accept,
            target: m5.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>Les droites <F>y = 2x + 1</F> et <F>y = 2x − 7</F> sont-elles parallèles ?</>,
            hint: <>Comparez les coefficients directeurs.</>,
            answer: <>Les coefficients directeurs sont égaux, <F>2 = 2</F>, donc les droites sont parallèles. Le <F>p</F> différent signifie qu’elles sont distinctes, non confondues.</>,
            accept: m5.exercises[2].accept,
            target: m5.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>Les droites <F>y = 3x + 2</F> et <F>y = −(1/3)x + 1</F> sont-elles perpendiculaires ?</>,
            hint: <>Calculez le produit des coefficients directeurs.</>,
            answer: <>Le produit des coefficients directeurs vaut <F>3 × (−1/3) = −1</F> : la condition est remplie et les droites sont perpendiculaires.</>,
            accept: m5.exercises[3].accept,
            target: m5.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>Une droite a pour coefficient directeur <F>2</F> et passe par le point <span className="app-end"><F>A(3 ; 5)</F>.</span> Quelle est la valeur de l’ordonnée à l’origine <F>p</F> ?</>,
            hint: <>Remplacez <F>x = 3</F> et <F>y = 5</F> dans <F>y = 2x + p</F>.</>,
            answer: <><F>5 = 2 × 3 + p</F>, soit <F>5 = 6 + p</F>, d’où <F>p = −1</F> ; l’équation de la droite est <span className="app-end"><F>y = 2x − 1</F>.</span></>,
            accept: m5.exercises[4].accept,
            target: m5.exercises[4].target,
        },
    ],
    examIncluded: m5.examIncluded,
    examLead: <>La cinquième unité figure au programme de l’examen de la classe de 9e selon la dernière liste officielle publiée.</>,
};
