import React from 'react';
import { F, Lesson } from '../lesson';
import { m2Figures } from './m2-figures';
import { m2 } from './m2';

/* French version of unit 2. Arabic original: m2.tsx. English version: m2.en.tsx.
   Accepted answers come from the Arabic exercise so the three languages agree. */

export const m2fr: Lesson = {
    title: 'Expressions algébriques',
    fact: 'Mathématiques · Unité 2 · Expressions algébriques',
    intro:
        'Cette unité présente le polynôme et ses éléments, les opérations sur les polynômes, la valeur numérique et les racines, puis les expressions fractionnaires et l’équation (ax+b)/(cx+d)=0. Elle se termine par cinq exercices corrigés aussitôt.',
    figures: m2Figures,
    explain: [
        'Un polynôme est une somme de termes, chaque terme étant un nombre multiplié par l’inconnue élevée à une puissance entière naturelle.',
        'Son degré est la plus grande puissance dont le coefficient n’est pas nul ; si le terme de plus haut degré disparaît après simplification, le degré baisse.',
        'On additionne et on soustrait seulement les termes semblables, et on développe avec les trois identités remarquables.',
        'La valeur numérique est le résultat de la substitution, et une racine est un nombre qui annule le polynôme.',
        'Une expression fractionnaire est définie lorsque le dénominateur n’est pas nul, et une fraction est nulle lorsque son numérateur est nul.',
    ],
    terms: [
        { name: 'Polynôme', def: <>Une somme de termes de la forme <F>a·xⁿ</F>, où <F>a</F> est un réel et <F>n</F> un entier naturel.</> },
        { name: 'Degré du polynôme', def: <>La plus grande puissance de l’inconnue dont le coefficient n’est pas nul. Exemple : le degré de <F>4x² − x − 4</F> est 2.</> },
        { name: 'Coefficient', def: <>Le nombre par lequel on multiplie l’inconnue dans un terme. Dans <F>3x²</F>, le coefficient est 3.</> },
        { name: 'Terme constant', def: <>Le terme qui ne contient pas l’inconnue. Dans <F>2x² − 3x + 1</F>, le terme constant est 1.</> },
        { name: 'Valeur numérique', def: <>Le résultat obtenu lorsqu’on remplace l’inconnue par un nombre donné. On écrit <F>P(2)</F> pour la valeur de <F>P</F> en <F>x = 2</F>.</> },
        { name: 'Racine d’un polynôme', def: <>Le nombre <F>a</F> tel que <F>P(a) = 0</F>.</> },
        {
            name: 'Expression fractionnaire et son domaine',
            def: <>Une expression dont le numérateur et le dénominateur sont des polynômes. Elle est définie pour toute valeur de l’inconnue qui n’annule pas le dénominateur.</>,
        },
    ],
    mistake: {
        wrong: (
            <>
                Se tromper de signe avec un nombre négatif : l’élève calcule <F>(−2)²</F> et trouve <F>−4</F>, ou oublie de changer les signes dans une soustraction.
            </>
        ),
        fix: (
            <>
                Mettez le nombre négatif entre parenthèses : <F>(−2)² = 4</F> et <F>−2² = −4</F>. Dans une soustraction, changez le signe de
                tous les termes qui suivent le signe moins avant d’additionner.
            </>
        ),
    },
    rules: [
        <>
            Un polynôme est une somme de termes de la forme <F>a·xⁿ</F>. Son degré est la plus grande puissance de l’inconnue dont le coefficient n’est pas nul.
        </>,
        'Pour additionner ou soustraire deux polynômes, on regroupe les termes semblables : même puissance, on additionne les coefficients et on garde la puissance.',
        <>
            Pour développer un produit, on distribue chaque terme sur l’autre. On utilise les identités remarquables :
            <span className="app-formula"><F ltr>(a + b)² = a² + 2ab + b²</F></span>
            <span className="app-formula"><F ltr>(a − b)² = a² − 2ab + b²</F></span>
            <span className="app-formula"><F ltr>(a + b)(a − b) = a² − b²</F></span>
        </>,
        <>Pour calculer une valeur numérique, on remplace l’inconnue par le nombre, en surveillant le signe du nombre négatif : <F>(−2)²</F> vaut 4, et <F>−2²</F> vaut −4.</>,
        <>
            Le nombre <F>a</F> est racine du polynôme <F>P</F> si et seulement si <F>P(a) = 0</F>.
        </>,
        <>
            Une expression fractionnaire est définie lorsque son dénominateur n’est pas nul. L’équation <F>(ax+b)/(cx+d) = 0</F> équivaut à <F>ax+b = 0</F> avec <F>cx+d ≠ 0</F> : on rejette toute solution qui annule le dénominateur.
        </>,
    ],
    example: {
        prompt: (
            <>
                Soit <F>A(x) = (x+3)(x−2) − (x−1)²</F>. Développez et réduisez <F>A(x)</F>, puis calculez <F>A(0)</F> et <F>A(5)</F>, puis résolvez <F>A(x) = 0</F>.
            </>
        ),
        steps: [
            <>On développe le premier produit : <F>(x+3)(x−2) = x² − 2x + 3x − 6 = x² + x − 6</F>.</>,
            <>On développe le carré : <F>(x−1)² = x² − 2x + 1</F>, car <F>(a−b)² = a² − 2ab + b²</F>.</>,
            <>On soustrait en surveillant les parenthèses : <F>A(x) = x² + x − 6 − x² + 2x − 1</F>. Les deux derniers termes changent de signe.</>,
            <>On réduit : <F>A(x) = 3x − 7</F>. Les termes en <F>x²</F> disparaissent, donc le degré de <F>A</F> est 1 et non 2.</>,
            <>Valeurs numériques : <F>A(0) = −7</F> et <F>A(5) = 15 − 7 = 8</F>.</>,
            <>On résout <F>A(x) = 0</F> : soit <F>3x − 7 = 0</F>, d’où <F>x = 7/3</F>. Ce nombre est la racine de <F>A</F>.</>,
            <>
                Expression fractionnaire : <F>B(x) = (2x−6)/(x−4)</F> est définie pour <F>x ≠ 4</F>. Et <F>B(x) = 0</F> équivaut à <F>2x − 6 = 0</F>, soit <F>x = 3</F>, solution acceptée car <F>3 ≠ 4</F>.
            </>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <><F>P(x) = (x²−1)(x+4) − x³</F>. Quel est le degré de ce polynôme ?</>,
            hint: <>Développez d’abord le produit, puis soustrayez. Regardez ce qui arrive au terme <F>x³</F>.</>,
            answer: <><F>(x²−1)(x+4) = x³ + 4x² − x − 4</F>. Après soustraction : <F>P(x) = 4x² − x − 4</F> ; le terme <F>x³</F> a disparu et le degré de <F>P</F> est 2.</>,
            accept: m2.exercises[0].accept,
            target: m2.exercises[0].target,
        },
        {
            n: 2,
            prompt: <><F>P(x) = 2x² − 3x + 1</F>. Calculez la valeur numérique <F>P(−2)</F>.</>,
            hint: <>Remplacez <F>x</F> par <F>−2</F> entre parenthèses, car <F>(−2)² = 4</F> et non <F>−4</F>.</>,
            answer: <><F>P(−2) = 2(4) − 3(−2) + 1 = 8 + 6 + 1 = 15</F> ; la valeur numérique est 15.</>,
            accept: m2.exercises[1].accept,
            target: m2.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>Une des racines du polynôme <F>P(x) = x² − 5x + 6</F> est <F>2</F>. Quelle est l’autre racine ?</>,
            hint: <>Vérifiez : <F>P(2) = 4 − 10 + 6 = 0</F>. Cherchez un nombre dont la somme avec <F>2</F> vaut <F>5</F> et le produit vaut <F>6</F>.</>,
            answer: <><F>P(x) = (x−2)(x−3)</F>, donc l’autre racine est <F>3</F>. Vérification : <F>P(3) = 9 − 15 + 6 = 0</F>, la racine est bonne.</>,
            accept: m2.exercises[2].accept,
            target: m2.exercises[2].target,
        },
        {
            n: 4,
            prompt: <><F>(2x−8)/(x−1) = 0</F>. Résolvez cette équation.</>,
            hint: <>Une fraction est nulle lorsque son numérateur est nul, à condition que le dénominateur ne le soit pas.</>,
            answer: <><F>2x − 8 = 0</F>, donc <F>x = 4</F>. On vérifie le dénominateur : <F>4 − 1 = 3 ≠ 0</F>, la solution est acceptée.</>,
            accept: m2.exercises[3].accept,
            target: m2.exercises[3].target,
        },
        {
            n: 5,
            prompt: <><F>(x+4)² − (x−1)(x+2)</F>. Développez cette expression puis réduisez-la.</>,
            hint: <>Utilisez <F>(a+b)² = a² + 2ab + b²</F> pour le premier terme, distribuez dans le second, puis soustrayez en changeant les signes.</>,
            answer: (
                <>
                    <F>(x+4)² = x² + 8x + 16</F> et <F>(x−1)(x+2) = x² + x − 2</F>. En soustrayant : <F>x² + 8x + 16 − x² − x + 2 = 7x + 18</F>, une expression du premier degré.
                </>
            ),
            accept: m2.exercises[4].accept,
            target: m2.exercises[4].target,
            closeMessage: <>Les termes en <F>x²</F> disparaissent. Regroupez les termes semblables : <F>8x − x</F> et <F>16 + 2</F>.</>,
        },
    ],
    examIncluded: m2.examIncluded,
    examLead: <>La deuxième unité figure au programme de l’examen de la classe de 9e selon la dernière liste officielle publiée.</>,
};
