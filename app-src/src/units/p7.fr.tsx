import React from 'react';
import { F, Lesson } from '../lesson';
import { p7Figures } from './p7-figures';
import { p7 } from './p7';

/* French version of physics unit 7. The Arabic original is p7.tsx; the English version is p7.en.tsx. */

export const p7fr: Lesson = {
    title: 'Les actions mécaniques',
    fact: 'Physique · Chapitre 7 · Les actions mécaniques',
    intro:
        'Cette unité présente l’action mécanique, le vecteur force et ses éléments, la mesure de l’intensité d’une force, et le poids comme action à distance. Elle se termine par cinq exercices corrigés aussitôt.',
    figures: p7Figures,
    explain: [
        'Une action mécanique est l’effet qu’un corps exerce sur un autre ; elle peut être de contact, comme pousser, tirer ou frotter, ou à distance, comme le poids ou l’attraction d’un aimant.',
        <>On modélise cette action par un vecteur force défini par quatre éléments : le point d’application, la droite d’action, le sens et l’intensité.</>,
        <>L’intensité d’une force se mesure avec un dynamomètre, qui est un ressort gradué, et son unité est le newton <F>(N)</F>.</>,
        <>Le poids est une action à distance exercée par la Terre sur le corps, et il se calcule par <F>P = m × g</F> avec <F>g ≈ 9,8 N/kg</F> ; son sens est toujours vers le bas.</>,
        'Le point d’application du poids est le centre de gravité du corps ; si le corps est immobile ou en mouvement rectiligne uniforme, les forces qui s’exercent sur lui se compensent.',
    ],
    terms: [
        { name: 'Action mécanique', def: 'Effet qu’un corps exerce sur un autre, modélisé par un vecteur force.' },
        { name: 'La force', sym: 'F', def: 'Le modèle vectoriel d’une action mécanique.' },
        { name: 'Vecteur force', def: 'Une flèche qui représente la force, définie par quatre éléments : point d’application, droite d’action, sens et intensité.' },
        { name: 'Point d’application', def: 'Le point où la force est appliquée au corps.' },
        { name: 'Intensité d’une force', def: 'La valeur de la force, mesurée en newtons.' },
        { name: 'Le dynamomètre', def: 'Appareil qui mesure l’intensité d’une force, fondé sur l’allongement d’un ressort.' },
        { name: 'Action à distance', def: 'Action qu’un corps exerce sur un autre sans contact, comme le poids ou l’attraction d’un aimant.' },
    ],
    mistake: {
        wrong: (
            <>
                Croire que la masse est le poids et écrire qu’un corps de <F>2 kg</F> a un poids de <F>2 N</F>, oublier de convertir les grammes en kilogrammes avant de multiplier par <F>g</F>, ou dessiner un vecteur force sans sens ni droite d’action.
            </>
        ),
        fix: (
            <>
                La masse se mesure en kilogrammes et le poids est une force en newtons : <F>P = m × g</F>, donc un corps de <F>2 kg</F> pèse <F>19,6 N</F>. On convertit d’abord les grammes en kilogrammes : <F>100 g = 0,1 kg</F>, et un vecteur force se dessine avec ses quatre éléments, pas seulement avec son intensité.
            </>
        ),
    },
    rules: [
        'Une action mécanique se modélise par un vecteur force, défini par son point d’application, sa droite d’action, son sens et son intensité.',
        <>L’intensité d’une force se mesure avec un dynamomètre, et son unité est le newton <F>(N)</F>.</>,
        'Une action mécanique peut être de contact (pousser, tirer, frotter) ou à distance (le poids, un aimant).',
        <>Le poids est une action à distance exercée par la Terre sur le corps : <F>P = m × g</F>, avec <F>g ≈ 9,8 N/kg</F>.</>,
        'Le poids est un vecteur toujours dirigé vers le bas, et son point d’application est le centre de gravité du corps.',
        'Si les forces qui s’exercent sur un corps se compensent, il reste immobile ou en mouvement rectiligne uniforme.',
    ],
    example: {
        prompt: (
            <>
                Un corps de masse <F>2 kg</F> est posé sur une table horizontale. Quel est son poids ? Et quelle est la réaction de la table ? Puis quel est le poids d’un corps de masse <F>500 g</F> ?
            </>
        ),
        steps: [
            <>Poids : <F>P = m × g</F>, avec <F>m = 2 kg</F> et <F>g = 9,8 N/kg</F>.</>,
            <>Donc <F>P = 2 × 9,8 = 19,6 N</F>, dirigé vers le bas.</>,
            'Le corps est immobile sur la table, donc les deux forces qui agissent sur lui se compensent : son poids et la réaction de la table.',
            <>La réaction de la table a la même intensité, <F>19,6 N</F>, et le sens opposé, c’est-à-dire vers le haut.</>,
            <>Pour un corps de <F>500 g</F> : <F>m = 0,5 kg</F>, et <F>P = 0,5 × 9,8 = 4,9 N</F>.</>,
            <>En prenant <F>g = 10 N/kg</F> pour simplifier, le poids serait de <F>20 N</F> : l’écart ne vient que de l’arrondi.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Quel est le poids d’un corps de masse <F>5 kg</F>, en newtons, avec <F>g = 9,8 N/kg</F> ?</>,
            hint: <><F>P = m × g</F></>,
            answer: (
                <>
                    <F>P = 5 × 9,8 = 49 N</F>
                </>
            ),
            accept: p7.exercises[0].accept,
            target: p7.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>Un corps a un poids de <F>19,6 N</F>. Quelle est sa masse, en kilogrammes ?</>,
            hint: <>Divisez le poids par <F>9,8</F>.</>,
            answer: (
                <>
                    <F>m = 19,6/9,8 = 2 kg</F>
                </>
            ),
            accept: p7.exercises[1].accept,
            target: p7.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>Quelle est l’unité de l’intensité d’une force ?</>,
            hint: <>L’unité porte le nom du savant Newton.</>,
            answer: <>L’unité d’intensité d’une force est le newton, de symbole <F>N</F>.</>,
            accept: [...p7.exercises[2].accept, 'le newton', 'un newton', 'newtons'],
        },
        {
            n: 4,
            prompt: <>Quel appareil mesure l’intensité d’une force ?</>,
            hint: <>Il repose sur l’allongement d’un ressort gradué.</>,
            answer: <>Le dynamomètre, un ressort gradué sur lequel on lit l’intensité de la force en newtons.</>,
            accept: [...p7.exercises[3].accept, 'le dynamometre', 'un dynamometre', 'dynamometre'],
        },
        {
            n: 5,
            prompt: <>Quel est le poids d’un corps de masse <F>100 g</F>, en newtons, avec <F>g = 9,8 N/kg</F> ?</>,
            hint: <>Convertissez d’abord les grammes en kilogrammes.</>,
            answer: (
                <>
                    <F>m = 0,1 kg</F>, et <F>P = 0,1 × 9,8 = 0,98 N</F>
                </>
            ),
            accept: p7.exercises[4].accept,
            target: p7.exercises[4].target,
        },
    ],
    examIncluded: p7.examIncluded,
    examLead: <>Le septième chapitre figure dans la liste de l’examen de la classe de 9e selon la dernière liste officielle publiée.</>,
    caveat: <>Les sections de ce chapitre ne sont pas encore établies sur le document du Centre de recherche et de développement pédagogiques, qui ne présente que les titres des chapitres : elles demandent une relecture par un professeur.</>,
};
