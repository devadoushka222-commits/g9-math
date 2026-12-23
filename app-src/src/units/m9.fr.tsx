import React from 'react';
import { F, Lesson } from '../lesson';
import { m9Figures } from './m9-figures';
import { m9 } from './m9';

/* French version of unit 9. Arabic original: m9.tsx. English version: m9.en.tsx.
   Accepted answers come from the Arabic exercise so the three languages agree. */

export const m9fr: Lesson = {
    title: 'Système de deux équations',
    fact: 'Mathématiques · Unité 9 · Système de deux équations',
    intro:
        'Cette unité présente le système de deux équations du premier degré à deux inconnues, sa résolution par substitution et par combinaison, et l’interprétation graphique de la solution. Elle se termine par cinq exercices corrigés aussitôt.',
    figures: m9Figures,
    explain: [
        'Un système de deux équations, ce sont deux équations du premier degré à deux inconnues, x et y, dont on cherche les valeurs en même temps, et non l’une après l’autre.',
        'La solution du système est un couple (x ; y) qui vérifie les deux équations à la fois ; vérifier une seule équation ne suffit pas.',
        'Par substitution, on exprime une inconnue en fonction de l’autre dans une équation, puis on remplace dans la seconde : il ne reste qu’une inconnue.',
        'Par combinaison, on multiplie l’une des équations, ou les deux, par un nombre choisi pour que les coefficients d’une inconnue deviennent opposés, puis on additionne : cette inconnue disparaît.',
        'Graphiquement, chaque équation est une droite et la solution est leur point d’intersection : un seul point, pas de point (droites parallèles), ou une infinité (droites confondues).',
    ],
    terms: [
        { name: 'Système de deux équations', def: <>Deux équations du premier degré à deux inconnues <F>x</F> et <F>y</F>, à résoudre ensemble.</> },
        { name: 'Solution du système', def: <>Tout couple <F>(x ; y)</F> qui vérifie les deux équations en même temps.</> },
        { name: 'Méthode de substitution', def: 'On exprime une inconnue en fonction de l’autre dans une équation, puis on remplace dans la seconde.' },
        { name: 'Méthode de combinaison', def: 'On multiplie les équations par des nombres choisis puis on les additionne, ce qui élimine une inconnue.' },
        { name: 'Système à solution unique', def: 'Le système vérifié par un seul couple, point d’intersection des deux droites.' },
        { name: 'Système sans solution', def: 'Le système qu’aucun couple ne vérifie ; ses deux droites sont parallèles et ne se coupent pas.' },
        { name: 'Système à une infinité de solutions', def: 'Le système dont les deux équations sont équivalentes ; tout couple d’une même droite le vérifie.' },
    ],
    mistake: {
        wrong: (
            <>
                Résoudre chaque équation séparément et trouver deux valeurs différentes pour la même inconnue, vérifier le couple dans une seule équation,
                ou se tromper de signe en substituant ou en multipliant une équation.
            </>
        ),
        fix: (
            <>
                La solution est un seul couple qui vérifie les deux équations : vérifiez toujours dans les deux. Par combinaison, choisissez la multiplication
                qui rend les coefficients opposés, et surveillez les signes quand vous multipliez par un nombre négatif.
            </>
        ),
    },
    rules: [
        <>La solution est un couple <F>(x ; y)</F> qui vérifie les deux équations, et pas une seule.</>,
        <>Par substitution : on exprime <F>x</F> en fonction de <F>y</F> dans une équation, puis on remplace dans l’autre pour obtenir une équation à une inconnue.</>,
        <>Par combinaison : on multiplie chaque équation par un nombre pour que les coefficients d’une inconnue soient opposés, puis on additionne pour l’éliminer.</>,
        <>Si les deux droites se coupent en un point, le système a une solution unique : les coordonnées de ce point.</>,
        <>Si les droites ont le même coefficient directeur, elles sont parallèles et le système n’a pas de solution.</>,
        <>Si les droites sont confondues, le système a une infinité de solutions.</>,
        <>On vérifie toujours en remplaçant le couple trouvé dans les deux équations.</>,
    ],
    example: {
        prompt: (
            <>
                Résolvez le système : <F>2x + 3y = 12</F> et <F>x − y = 1</F>, puis vérifiez la solution.
            </>
        ),
        steps: [
            <>On exprime <F>x</F> dans la deuxième équation : <F>x = y + 1</F>.</>,
            <>On remplace dans la première : <F>2(y + 1) + 3y = 12</F>.</>,
            <>On développe : <F>2y + 2 + 3y = 12</F>, soit <F>5y + 2 = 12</F>.</>,
            <>On résout : <F>5y = 10</F>, donc <F>y = 2</F>.</>,
            <>On revient à la substitution : <F>x = 2 + 1 = 3</F>, donc la solution est le couple <F>(3 ; 2)</F>.</>,
            <>Vérification dans la première : <F>2 × 3 + 3 × 2 = 6 + 6 = 12</F>, et dans la seconde : <F>3 − 2 = 1</F> : la solution est juste.</>,
            <>Graphiquement, les deux équations sont deux droites qui se coupent au point <F>(3 ; 2)</F>, solution unique du système.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Résolvez par substitution le système : <F>x + y = 7</F> et <span className="app-end"><F>x − y = 1</F>.</span> Combien vaut <F>x</F> ?</>,
            hint: <>Exprimez <F>x = 7 − y</F> et remplacez dans la deuxième équation.</>,
            answer: <><F>x = 7 − y</F>, puis <F>7 − y − y = 1</F>, soit <F>2y = 6</F> et <F>y = 3</F>, donc <F>x = 4</F>.</>,
            accept: m9.exercises[0].accept,
            target: m9.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>Résolvez par combinaison le système : <F>2x + y = 11</F> et <span className="app-end"><F>3x − y = 9</F>.</span> Combien vaut <F>y</F> ?</>,
            hint: <>Les coefficients sont opposés : additionnez directement les deux équations.</>,
            answer: <>En additionnant : <F>5x = 20</F>, donc <F>x = 4</F>, et dans la première <F>y = 11 − 8 = 3</F>.</>,
            accept: m9.exercises[1].accept,
            target: m9.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>Résolvez le système : <F>y = 2x</F> et <span className="app-end"><F>x + y = 9</F>.</span> Combien vaut <F>y</F> ?</>,
            hint: <>Remplacez <F>y</F> par <F>2x</F> dans la deuxième équation.</>,
            answer: <><F>x + 2x = 9</F>, soit <F>3x = 9</F> et <F>x = 3</F>, donc <F>y = 6</F>.</>,
            accept: m9.exercises[2].accept,
            target: m9.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>Un système a pour équations <F>y = 2x + 1</F> et <span className="app-end"><F>y = 2x − 3</F>.</span> Combien a-t-il de solutions ?</>,
            hint: <>Les deux droites ont le même coefficient directeur : quelle est leur position ?</>,
            answer: <>Les droites sont parallèles car le coefficient directeur est le même, <F>2</F> : elles ne se coupent pas, donc le système a <F>0</F> solution.</>,
            accept: m9.exercises[3].accept,
            target: m9.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>Quatre stylos et trois cahiers coûtent <F>26</F> dollars, et un stylo avec un cahier coûtent <F>7</F> dollars. Combien coûte un stylo, en dollars ?</>,
            hint: <>Écrivez le système : <F>4p + 3c = 26</F> et <F>p + c = 7</F>, puis exprimez <F>c</F> et remplacez.</>,
            answer: <><F>c = 7 − p</F>, donc <F>4p + 21 − 3p = 26</F>, d’où <F>p = 5</F> dollars, et le cahier <F>2</F> dollars.</>,
            accept: m9.exercises[4].accept,
            target: m9.exercises[4].target,
        },
    ],
    examIncluded: m9.examIncluded,
    examLead: <>La neuvième unité ne figure pas dans la liste de l’examen du brevet, d’après la dernière liste officielle publiée.</>,
};
