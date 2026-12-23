import React from 'react';
import { F, Lesson } from '../lesson';
import { m12Figures } from './m12-figures';
import { m12 } from './m12';

/* French version of unit 12. Arabic original: m12.tsx. English version: m12.en.tsx.
   Accepted answers come from the Arabic exercise so the three languages agree. */

export const m12fr: Lesson = {
    title: 'Triangles semblables',
    fact: 'Mathématiques · Unité 12 · Triangles semblables',
    intro:
        'Cette unité présente les triangles semblables et les cas de similitude, le rapport entre les périmètres et entre les aires, et le lien avec la propriété de Thalès. Elle se termine par cinq exercices corrigés aussitôt.',
    figures: m12Figures,
    explain: [
        'Deux triangles semblables ont la même forme à des tailles différentes : leurs angles correspondants sont égaux et leurs côtés correspondants sont proportionnels.',
        'Le rapport de similitude k est un côté du second triangle divisé par le côté correspondant du premier, et c’est le même rapport pour tous les côtés correspondants.',
        'Deux triangles sont semblables dès que deux angles sont égaux, ou que les trois côtés sont proportionnels, ou qu’un angle est égal et que les deux côtés qui l’entourent sont proportionnels.',
        'Le rapport des périmètres vaut le rapport de similitude k, tandis que le rapport des aires vaut son carré, k².',
        'La propriété de Thalès est un cas particulier de la similitude : une droite parallèle à un côté coupe les deux autres côtés et forme un triangle semblable au triangle de départ.',
    ],
    terms: [
        { name: 'Triangles semblables', def: 'Deux triangles dont les angles correspondants sont égaux et les côtés correspondants proportionnels.' },
        { name: 'Rapport de similitude', sym: 'k', def: 'Un côté du second triangle divisé par le côté correspondant du premier.' },
        { name: 'Cas de similitude AAA', def: 'Si deux angles d’un triangle sont égaux à deux angles d’un autre, les deux triangles sont semblables.' },
        { name: 'Cas de similitude SAS', def: 'Si un angle est égal et que les deux côtés qui l’entourent sont proportionnels, les triangles sont semblables.' },
        { name: 'Cas de similitude SSS', def: 'Si les trois côtés d’un triangle sont proportionnels aux côtés correspondants d’un autre, les triangles sont semblables.' },
        { name: 'Rapport des périmètres', def: <>Le rapport des périmètres de deux triangles semblables vaut le rapport de similitude <span className="app-end"><F>k</F>.</span></> },
        { name: 'Rapport des aires', def: <>Le rapport des aires de deux triangles semblables vaut <F>k²</F>, le carré du rapport de similitude.</> },
    ],
    mistake: {
        wrong: (
            <>
                Croire que le rapport des aires est le rapport de similitude lui-même au lieu de son carré, mélanger l’ordre de la proportion en mettant le côté
                du premier triangle au numérateur une fois et celui du second une autre fois, ou utiliser des côtés qui ne se correspondent pas.
            </>
        ),
        fix: (
            <>
                On écrit toujours la proportion avec les côtés correspondants et dans le même ordre, et on retient que le rapport des périmètres est <F>k</F> et
                celui des aires <F>k²</F>. Si le triangle grandit, <F>k &gt; 1</F> ; s’il rapetisse, <F>k &lt; 1</F>.
            </>
        ),
    },
    rules: [
        <>Deux angles égaux suffisent pour que les triangles soient semblables, car le troisième angle est alors égal lui aussi.</>,
        <>Dans deux triangles semblables, les angles correspondants sont égaux et les côtés correspondants sont proportionnels avec le même rapport <span className="app-end"><F>k</F>.</span></>,
        <>Si <F>k &lt; 1</F>, le second triangle est une réduction du premier ; si <F>k &gt; 1</F>, c’est un agrandissement.</>,
        <>Le rapport des périmètres vaut <F>k</F>, et le rapport des aires vaut <F>k²</F></>,
        <>Propriété de Thalès : une droite parallèle à un côté d’un triangle coupe les deux autres côtés et forme un triangle semblable au triangle de départ.</>,
        <>Dans la configuration de Thalès, le rapport des deux côtés coupés est égal au rapport des deux côtés entiers.</>,
        <>Pour écrire une proportion correctement, on met les côtés correspondants au numérateur et au dénominateur dans le même ordre.</>,
    ],
    example: {
        prompt: (
            <>
                Le triangle <F>ABC</F> a <F>AB = 6</F>, <F>AC = 9</F> et <span className="app-end"><F>BC = 12</F>.</span> Le triangle <F>DEF</F> lui est semblable ; le côté <F>DE</F> correspond à <F>AB</F> et mesure <span className="app-end"><F>4</F>.</span> Quel est le rapport de similitude ? Quelles sont les longueurs <F>EF</F> et <F>DF</F> ? Et les rapports des périmètres et des aires ?
            </>
        ),
        steps: [
            <>Le rapport de similitude est le côté du second divisé par le côté correspondant du premier : <F>k = DE ÷ AB = 4 ÷ 6 = 2/3</F></>,
            <>Le côté <F>EF</F> correspond à <F>BC</F>, donc <F>EF = 12 × 2/3 = 8</F></>,
            <>Le côté <F>DF</F> correspond à <F>AC</F>, donc <F>DF = 9 × 2/3 = 6</F></>,
            <>Périmètre du premier : <F>6 + 9 + 12 = 27</F> ; périmètre du second : <F>4 + 6 + 8 = 18</F></>,
            <>Vérification du rapport des périmètres : <F>18 ÷ 27 = 2/3</F>, qui vaut bien <F>k</F>.</>,
            <>Le rapport des aires vaut <F>k² = (2/3)² = 4/9</F> : l’aire du second est plus petite que celle du premier.</>,
            <>Et comme <F>k &lt; 1</F>, le triangle <F>DEF</F> est une réduction du triangle <F>ABC</F> au rapport <F>2/3</F></>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Deux triangles semblables ont un rapport de similitude de <span className="app-end"><F>2/3</F>.</span> Un côté du premier triangle mesure <F>12</F> : quelle est la longueur du côté correspondant du second ?</>,
            hint: <>Multipliez la longueur par le rapport de similitude.</>,
            answer: <><F>12 × 2/3 = 8</F></>,
            accept: m12.exercises[0].accept,
            target: m12.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>Deux triangles semblables ont un rapport de similitude de <span className="app-end"><F>3</F>.</span> Le périmètre du premier est <F>10</F> : quel est le périmètre du second ?</>,
            hint: <>Le rapport des périmètres vaut le rapport de similitude.</>,
            answer: <><F>10 × 3 = 30</F></>,
            accept: m12.exercises[1].accept,
            target: m12.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>Deux triangles semblables ont un rapport de similitude de <span className="app-end"><F>2</F>.</span> Quel est le rapport de leurs aires ?</>,
            hint: <>Le rapport des aires est le carré du rapport de similitude.</>,
            answer: <><F>k² = 2² = 4</F> : l’aire du second est quatre fois celle du premier.</>,
            accept: m12.exercises[2].accept,
            target: m12.exercises[2].target,
        },
        {
            n: 4,
            prompt: (
                <>
                    Dans le triangle <F>ABC</F>, le point <F>M</F> est sur <F>[AB]</F> et le point <F>N</F> sur <F>[AC]</F>, et la droite <F>(MN)</F> est parallèle à <span className="app-end"><F>(BC)</F>.</span> Si <F>AM = 3</F>, <F>AB = 9</F> et <F>AN = 2</F>, quelle est la longueur <F>AC</F> ?
                </>
            ),
            hint: <>Par Thalès : <F>AM/AB = AN/AC</F></>,
            answer: <><F>3/9 = 2/AC</F>, donc <F>AC = 2 × 3 = 6</F></>,
            accept: m12.exercises[3].accept,
            target: m12.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>Deux triangles semblables ont une aire de <F>9</F> pour le premier et de <span className="app-end"><F>36</F>.</span> pour le second. Quel est le rapport de similitude du premier au second ?</>,
            hint: <>Le rapport des aires est <F>9/36</F>, et le rapport de similitude en est la racine carrée.</>,
            answer: <><F>k² = 9/36 = 1/4</F>, donc <F>k = 1/2</F></>,
            accept: m12.exercises[4].accept,
            target: m12.exercises[4].target,
        },
    ],
    examIncluded: m12.examIncluded,
    examLead: <>La douzième unité ne figure pas dans la liste de l’examen du brevet, d’après la dernière liste officielle publiée.</>,
};
