import React from 'react';
import { F, Lesson } from '../lesson';
import { m4Figures } from './m4-figures';
import { m4 } from './m4';

/* French version of unit 4. Arabic original: m4.tsx. English version: m4.en.tsx.
   Accepted answers come from the Arabic exercise so the three languages agree. */

export const m4fr: Lesson = {
    title: 'Proportionnalité et repère',
    fact: 'Mathématiques · Unité 4 · Proportionnalité et repère',
    intro:
        'Cette unité présente la proportionnalité dans un tableau, la relation algébrique qui l’écrit et sa représentation dans un repère. Elle se termine par cinq exercices corrigés aussitôt.',
    figures: m4Figures,
    explain: [
        'Deux grandeurs sont proportionnelles lorsqu’elles varient dans le même rapport : si l’une double, l’autre double ; si l’une est divisée par deux, l’autre aussi.',
        'On vérifie la proportionnalité en divisant chaque nombre de la deuxième ligne par celui qui est au-dessus : si tous les quotients donnent le même nombre, le tableau est un tableau de proportionnalité.',
        'Ce quotient constant est le coefficient de proportionnalité k, et la relation s’écrit y = kx.',
        'Dans un repère, la représentation de y = kx est une droite qui passe par l’origine O ; si k est positif la droite monte, si k est négatif elle descend.',
        'Pour tester un point, on remplace ses coordonnées dans la relation : si l’égalité est vraie, le point est sur la droite, sinon il n’y est pas.',
    ],
    terms: [
        { name: 'Proportionnalité', def: 'Une relation entre deux grandeurs : si l’une est multipliée par un nombre, l’autre est multipliée par le même nombre.' },
        { name: 'Coefficient de proportionnalité', sym: 'k', def: <>Le quotient d’une valeur par celle qui lui correspond : <F>k = y/x</F>, avec <F>x ≠ 0</F>.</> },
        { name: 'Tableau de proportionnalité', def: 'Un tableau à deux lignes où le quotient de chaque nombre de la deuxième ligne par celui qui est au-dessus est constant.' },
        { name: 'Repère', def: <>Deux axes perpendiculaires qui se coupent à l’origine <F>O</F> : l’axe des abscisses (horizontal) et l’axe des ordonnées (vertical).</> },
        { name: 'Coordonnées d’un point', def: <>Le couple <F>(x ; y)</F> qui repère la position du point : <F>x</F> sur l’axe des abscisses et <F>y</F> sur l’axe des ordonnées.</> },
        { name: 'Relation y = kx', def: 'L’écriture algébrique de la proportionnalité, où k est le coefficient de proportionnalité, un nombre constant non nul.' },
    ],
    mistake: {
        wrong: (
            <>
                Diviser dans le mauvais sens et calculer <F>x/y</F> au lieu de <F>y/x</F>, ou prendre n’importe quelle droite pour la représentation
                d’une proportionnalité même si elle ne passe pas par l’origine.
            </>
        ),
        fix: (
            <>
                Calculez toujours le quotient <F>y/x</F>, et rappelez-vous que <F>k</F> est un nombre constant non nul, qui peut être négatif. La
                droite d’une proportionnalité passe par l’origine <F>O</F> ; si elle n’y passe pas, ce n’est pas une proportionnalité.
            </>
        ),
    },
    rules: [
        <>Un tableau est un tableau de proportionnalité si tous les quotients <F>y/x</F> sont égaux au même nombre <F>k</F>.</>,
        <>La relation <F>y = kx</F> avec <F>k ≠ 0</F> écrit la proportionnalité. On en tire <F>y</F> si l’on connaît <F>x</F>, et <F>x = y/k</F> si l’on connaît <F>y</F>.</>,
        <>La représentation graphique de la relation <F>y = kx</F> est une droite qui passe par l’origine du repère.</>,
        <>Si <F>k &gt; 0</F> la droite monte et <F>y</F> augmente avec <span className="app-end"><F>x</F>.</span> Si <F>k &lt; 0</F> la droite descend et <F>y</F> diminue avec <F>x</F>.</>,
        <>Le point <F>(x ; y)</F> appartient à la droite si l’égalité <F>y = kx</F> est vraie, et il n’y appartient pas sinon.</>,
        <>Pour tracer la droite, il suffit de l’origine <F>O</F> et d’un deuxième point qui vérifie la relation.</>,
    ],
    example: {
        prompt: (
            <>
                Le prix de l’essence est proportionnel au nombre de litres : <F>4</F> litres coûtent <F>8</F> dollars. Quel est le coefficient de proportionnalité ? Complétez le tableau pour <F>6</F> et <F>10</F> litres, écrivez la relation, puis vérifiez si le point <F>(7 ; 15)</F> appartient à la droite.
            </>
        ),
        steps: [
            <>On calcule le quotient : <F>8/4 = 2</F>, donc le coefficient de proportionnalité est <F>k = 2</F> : c’est le prix d’un litre en dollars.</>,
            <>On complète le tableau en multipliant par <F>2</F> : <F>6</F> litres coûtent <F>12</F> dollars et <F>10</F> litres coûtent <F>20</F> dollars.</>,
            <>La relation algébrique est <F>y = 2x</F>, où <F>x</F> est le nombre de litres et <F>y</F> le prix en dollars.</>,
            <>La représentation est une droite qui passe par l’origine <F>O(0 ; 0)</F> et par le point <F>(5 ; 10)</F> ; elle monte car <F>k = 2 &gt; 0</F>.</>,
            <>On teste le point <F>(7 ; 15)</F> : <F>2 × 7 = 14</F>, et <F>14 ≠ 15</F>, donc ce point n’appartient pas à la droite. En revanche <F>(7 ; 14)</F> lui appartient.</>,
            <>Dans l’autre sens : celui qui a payé <F>30</F> dollars a pris <F>x = 30/2 = 15</F> litres.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Le prix de <F>5</F> livres est proportionnel à leur nombre, et le prix est <F>15</F> dollars. Quel est le coefficient de proportionnalité, c’est-à-dire le prix d’un livre ?</>,
            hint: <>Le coefficient est le quotient du prix par le nombre : <F>15/5</F>.</>,
            answer: <><F>k = 15/5 = 3</F>, donc un livre coûte <F>3</F> dollars.</>,
            accept: m4.exercises[0].accept,
            target: m4.exercises[0].target,
        },
        {
            n: 2,
            prompt: (
                <>
                    Dans un tableau de proportionnalité : <F>x = 2</F> correspond à <span className="app-end"><F>y = 7</F>.</span> Quelle est la valeur de <F>y</F> lorsque <F>x = 8</F> ?
                </>
            ),
            hint: <>Trouvez <F>k = 7/2 = 3,5</F>, puis multipliez <F>8</F> par ce coefficient.</>,
            answer: <><F>k = 7/2 = 3,5</F>, et <F>y = 3,5 × 8 = 28</F>.</>,
            accept: m4.exercises[1].accept,
            target: m4.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>La droite de proportionnalité <F>y = kx</F> passe par le point <span className="app-end"><F>(6 ; 15)</F>.</span> Quelle est la valeur du coefficient de proportionnalité ?</>,
            hint: <>Remplacez les coordonnées du point dans la relation, puis divisez par <F>6</F>.</>,
            answer: <><F>15 = k × 6</F>, donc le coefficient est <F>k = 15/6 = 2,5</F>.</>,
            accept: m4.exercises[2].accept,
            target: m4.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>Une voiture roule à vitesse constante et parcourt <F>240</F> kilomètres en <F>3</F> heures. Combien de kilomètres parcourt-elle en <F>5</F> heures à la même vitesse ?</>,
            hint: <>La distance est proportionnelle au temps. Cherchez d’abord la distance parcourue en une heure.</>,
            answer: <>En une heure elle parcourt <F>240/3 = 80</F> kilomètres. En <F>5</F> heures : <F>80 × 5 = 400</F> kilomètres.</>,
            accept: m4.exercises[3].accept,
            target: m4.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>Avec la relation <F>y = −3x</F>, quelle est la valeur de <F>y</F> lorsque <F>x = 4</F> ?</>,
            hint: <>Remplacez <F>x = 4</F> et faites attention au signe négatif.</>,
            answer: <><span className="app-end"><F>y = −3 × 4 = −12</F>.</span> La droite descend car <F>k = −3 &lt; 0</F>.</>,
            accept: m4.exercises[4].accept,
            target: m4.exercises[4].target,
        },
    ],
    examIncluded: m4.examIncluded,
    examLead: <>La quatrième unité figure au programme de l’examen de la classe de 9e selon la dernière liste officielle publiée.</>,
};
