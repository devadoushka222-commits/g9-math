import React from 'react';
import { F, Lesson } from '../lesson';
import { m8Figures } from './m8-figures';
import { m8 } from './m8';

/* French version of unit 8. Arabic original: m8.tsx. English version: m8.en.tsx.
   Accepted answers come from the Arabic exercise so the three languages agree. */

export const m8fr: Lesson = {
    title: 'Relations trigonométriques',
    fact: 'Mathématiques · Unité 8 · Relations trigonométriques',
    intro:
        'Cette unité présente le sinus, le cosinus et la tangente d’un angle aigu, leurs propriétés, et le lien entre la tangente et le coefficient directeur d’une droite dans un repère. Elle se termine par cinq exercices corrigés aussitôt.',
    figures: m8Figures,
    explain: [
        'Les rapports trigonométriques sont des nombres qui relient un angle aigu d’un triangle rectangle aux longueurs de ses côtés : connaître l’angle suffit à connaître les rapports.',
        'L’hypoténuse est le plus long côté, celui qui fait face à l’angle droit. Pour un angle aigu donné, le côté opposé est celui qui ne passe pas par son sommet, et le côté adjacent est l’autre côté, qui n’est pas l’hypoténuse.',
        'Le sinus d’un angle est l’opposé divisé par l’hypoténuse, le cosinus est l’adjacent divisé par l’hypoténuse, et la tangente est l’opposé divisé par l’adjacent, ce qui est aussi le sinus divisé par le cosinus.',
        'Deux propriétés essentielles : sin²α + cos²α = 1 pour tout angle aigu, et les rapports ne changent pas quand le triangle grandit ou rapetisse, car ils ne dépendent que de l’angle.',
        'Dans un repère, la tangente de l’angle qu’une droite fait avec l’axe des abscisses est égale au coefficient directeur de cette droite.',
    ],
    terms: [
        { name: 'Triangle rectangle', def: <>Un triangle qui a un angle droit, c’est-à-dire un angle de <F>90°</F>.</> },
        { name: 'Hypoténuse', def: 'Le côté opposé à l’angle droit ; c’est le plus long côté du triangle rectangle.' },
        { name: 'Côté opposé à un angle', def: 'Le côté qui ne passe pas par le sommet de cet angle.' },
        { name: 'Côté adjacent à un angle', def: 'L’un des deux côtés de l’angle, autre que l’hypoténuse.' },
        { name: 'Sinus d’un angle', sym: 'sin', def: 'Le côté opposé à l’angle divisé par l’hypoténuse.' },
        { name: 'Cosinus d’un angle', sym: 'cos', def: 'Le côté adjacent à l’angle divisé par l’hypoténuse.' },
        { name: 'Tangente d’un angle', sym: 'tan', def: 'Le côté opposé à l’angle divisé par le côté adjacent.' },
    ],
    mistake: {
        wrong: (
            <>
                Confondre le côté opposé et le côté adjacent, mettre l’hypoténuse au dénominateur puis au numérateur, ou croire que les rapports changent
                avec la taille du triangle.
            </>
        ),
        fix: (
            <>
                Repérez d’abord l’angle droit et l’hypoténuse, puis les deux côtés par rapport à l’angle demandé : l’opposé ne passe pas par son sommet, l’adjacent
                y passe. Et rappelez-vous que <F>sin²α + cos²α = 1</F> est toujours vrai, ce qui permet de repérer une erreur.
            </>
        ),
    },
    rules: [
        <>Dans un triangle rectangle, pour un angle aigu <F>α</F> : <F>sin α = opposé/hypoténuse</F>, <F>cos α = adjacent/hypoténuse</F> et <F>tan α = opposé/adjacent</F>.</>,
        <>La tangente d’un angle est le sinus divisé par le cosinus : <F>tan α = sin α / cos α</F>.</>,
        <>Pour tout angle aigu : <F>sin²α + cos²α = 1</F>, ce qui permet de trouver l’un des deux rapports quand on connaît l’autre.</>,
        <>Les rapports trigonométriques ne dépendent que de l’angle, pas de la taille du triangle : deux triangles semblables ont les mêmes rapports pour leurs angles égaux.</>,
        <>Pour un angle aigu <F>α</F> : <F>0 &lt; sin α &lt; 1</F>, <F>0 &lt; cos α &lt; 1</F> et <F>tan α &gt; 0</F>.</>,
        <>Dans un repère orthonormé, si <F>A(x ; y)</F> est un point de la droite <F>(OA)</F> autre que <F>O</F>, la tangente de l’angle que <F>(OA)</F> fait avec l’axe des abscisses vaut <F>y/x</F>, c’est-à-dire le coefficient directeur de la droite.</>,
    ],
    example: {
        prompt: (
            <>
                Le triangle <F>ABC</F> est rectangle en <F>B</F>, avec <F>AB = 3</F>, <F>BC = 4</F> et <span className="app-end"><F>AC = 5</F>.</span> Calculez <F>sin A</F>, <F>cos A</F> et <F>tan A</F>, puis <F>tan C</F>, et vérifiez la relation <span className="app-end"><F>sin²A + cos²A = 1</F>.</span>
            </>
        ),
        steps: [
            <>L’angle droit est en <F>B</F>, donc l’hypoténuse est <F>[AC]</F>, de longueur <F>5</F>.</>,
            <>Pour l’angle <F>A</F> : le côté opposé est <F>[BC]</F>, de longueur <F>4</F>, et le côté adjacent est <F>[AB]</F>, de longueur <F>3</F>.</>,
            <>Donc <F>sin A = 4/5 = 0.8</F> et <F>cos A = 3/5 = 0.6</F>.</>,
            <>Et <F>tan A = 4/3 ≈ 1.33</F>, ce qui est aussi <F>0.8/0.6</F>.</>,
            <>Vérification : <F>0.8² + 0.6² = 0.64 + 0.36 = 1</F>, la relation est bien vérifiée.</>,
            <>Pour l’angle <F>C</F> : le côté opposé est <F>[AB]</F>, de longueur <F>3</F>, et le côté adjacent est <F>[BC]</F>, de longueur <F>4</F>, donc <F>tan C = 3/4 = 0.75</F>.</>,
            <>Et si l’on trace dans un repère orthonormé la droite qui passe par <F>O</F> et <F>A(2 ; 6)</F>, la tangente de son angle avec l’axe des abscisses vaut <F>6/2 = 3</F>, qui est son coefficient directeur.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Le triangle <F>ABC</F> est rectangle en <F>B</F>, avec <F>AB = 3</F>, <F>BC = 4</F> et <span className="app-end"><F>AC = 5</F>.</span> Combien vaut <F>sin A</F> ?</>,
            hint: <>Le côté opposé à l’angle <F>A</F> est <F>[BC]</F>, et l’hypoténuse est <F>[AC]</F>.</>,
            answer: <><F>sin A = BC/AC = 4/5 = 0.8</F>.</>,
            accept: m8.exercises[0].accept,
            target: m8.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>Dans le même triangle, combien vaut <F>cos A</F> ?</>,
            hint: <>Le côté adjacent à l’angle <F>A</F> est <F>[AB]</F>, et l’hypoténuse est <F>[AC]</F>.</>,
            answer: <><F>cos A = AB/AC = 3/5 = 0.6</F>.</>,
            accept: m8.exercises[1].accept,
            target: m8.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>Dans le même triangle, combien vaut <F>tan C</F> ?</>,
            hint: <>Pour l’angle <F>C</F> : le côté opposé est <F>[AB]</F> et le côté adjacent <F>[BC]</F>.</>,
            answer: <><F>tan C = AB/BC = 3/4 = 0.75</F>.</>,
            accept: m8.exercises[2].accept,
            target: m8.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>Si <F>sin α = 0.6</F> et que <F>α</F> est un angle aigu, combien vaut <F>cos α</F> ?</>,
            hint: <>Utilisez <F>sin²α + cos²α = 1</F>.</>,
            answer: <><F>cos²α = 1 − 0.36 = 0.64</F>, et comme <F>α</F> est aigu son cosinus est positif, donc <F>cos α = 0.8</F>.</>,
            accept: m8.exercises[3].accept,
            target: m8.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>Dans un repère orthonormé, la droite <F>(OA)</F> passe par l’origine <F>O</F> et par le point <span className="app-end"><F>A(1 ; 2)</F>.</span> Quelle est la tangente de l’angle qu’elle fait avec l’axe des abscisses ?</>,
            hint: <>La tangente de l’angle vaut <F>y/x</F>, c’est le coefficient directeur.</>,
            answer: <><F>tan α = y/x = 2/1 = 2</F>, qui est le coefficient directeur de la droite <span className="app-end"><F>(OA)</F>.</span></>,
            accept: m8.exercises[4].accept,
            target: m8.exercises[4].target,
        },
    ],
    examIncluded: m8.examIncluded,
    examLead: <>La huitième unité figure dans la dernière liste publiée, mais seulement sa première partie, celle des angles aigus, sans le reste de ses parties.</>,
};
