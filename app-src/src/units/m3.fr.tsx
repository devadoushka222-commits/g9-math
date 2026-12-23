import React from 'react';
import { F, Lesson } from '../lesson';
import { m3Figures } from './m3-figures';
import { m3 } from './m3';

/* French version of unit 3. Arabic original: m3.tsx. English version: m3.en.tsx.
   Accepted answers come from the Arabic exercise so the three languages agree. */

export const m3fr: Lesson = {
    title: 'Droites et cercles',
    fact: 'Mathématiques · Unité 3 · Droites et cercles',
    intro:
        'Cette unité présente les positions relatives d’une droite et d’un cercle, la distance d’un point à une droite et les tangentes menées d’un point à un cercle. Elle se termine par cinq exercices corrigés aussitôt.',
    figures: m3Figures,
    explain: [
        'Une droite et un cercle peuvent se rencontrer en deux points, en un seul point, ou pas du tout. Ce qui décide, c’est la distance du centre du cercle à la droite.',
        'La distance d’un point à une droite est la longueur du segment perpendiculaire abaissé du point sur la droite : c’est la plus courte distance entre les deux.',
        'On compare cette distance d au rayon r : si d est plus grande, aucun point commun ; si elle est égale, la droite est tangente en un point ; si elle est plus petite, la droite est sécante en deux points.',
        'La tangente est perpendiculaire au rayon au point de contact, ce qui permet de calculer des longueurs avec Pythagore.',
        'Les deux tangentes menées d’un point extérieur ont la même longueur, et la perpendiculaire abaissée du centre sur une corde passe par le milieu de cette corde.',
    ],
    terms: [
        { name: 'Cercle', def: <>L’ensemble des points situés à la même distance d’un point fixe <F>O</F>. Ce point <F>O</F> est le centre.</> },
        { name: 'Rayon', sym: 'r', def: 'La distance du centre à un point quelconque du cercle.' },
        { name: 'Corde', def: 'Un segment qui joint deux points du cercle.' },
        { name: 'Diamètre', def: 'Une corde qui passe par le centre ; sa longueur est le double du rayon.' },
        {
            name: 'Distance d’un point à une droite',
            def: <>La longueur du segment <F>[OH]</F>, où <F>H</F> est le pied de la perpendiculaire abaissée de <F>O</F> sur la droite. C’est la plus courte distance entre les deux.</>,
        },
        { name: 'Tangente', def: 'Une droite qui rencontre le cercle en un seul point. Ce point est le point de contact.' },
        { name: 'Sécante', def: 'Une droite qui rencontre le cercle en deux points.' },
    ],
    mistake: {
        wrong: (
            <>
                Comparer la distance du centre à la droite avec le diamètre au lieu du rayon, ou compter les points communs sans comparer, et
                prendre une tangente pour une sécante en deux points.
            </>
        ),
        fix: (
            <>
                Comparez toujours au rayon <F>r</F> : <F>d &gt; r</F> la droite est extérieure, <F>d = r</F> elle est tangente en un point,{' '}
                <F>d &lt; r</F> elle est sécante en deux points. Le diamètre vaut <F>2r</F> et n’entre pas dans la comparaison.
            </>
        ),
    },
    rules: [
        <>La distance d’un point <F>O</F> à une droite est la longueur de la perpendiculaire abaissée de <F>O</F> sur la droite ; c’est la plus courte distance entre le point et la droite.</>,
        <>
            Soit <F>d</F> la distance du centre du cercle à une droite, et <F>r</F> le rayon :
            <span className="app-case"><span className="app-case-code">d &gt; r</span><span className="app-case-text">Aucun point commun, la droite est extérieure au cercle.</span></span>
            <span className="app-case"><span className="app-case-code">d = r</span><span className="app-case-text">Un seul point commun, la droite est tangente.</span></span>
            <span className="app-case"><span className="app-case-code">d &lt; r</span><span className="app-case-text">Deux points communs, la droite est sécante.</span></span>
        </>,
        <>La tangente à un cercle est perpendiculaire au rayon au point de contact. Réciproquement, si une droite est perpendiculaire à un rayon en son extrémité, elle est tangente au cercle.</>,
        <>
            D’un point <F>M</F> extérieur au cercle on mène deux tangentes <F>[MA]</F> et <F>[MB]</F>, et elles ont la même longueur : <span className="app-end"><F>MA = MB</F>.</span> La droite <F>(MO)</F> partage l’angle <span className="app-end"><F>AMB</F></span> en deux angles égaux.
        </>,
        <>
            Le triangle <F>OMA</F> est rectangle en <F>A</F>, donc Pythagore s’y applique : <span className="app-end"><F>OM² = OA² + MA²</F>.</span> On en déduit la longueur de la tangente si l’on connaît <F>OM</F> et le rayon.
        </>,
        'La perpendiculaire abaissée du centre sur une corde passe par le milieu de cette corde. La moitié de la corde vaut donc la racine carrée du carré du rayon moins le carré de la distance du centre à la corde.',
    ],
    example: {
        prompt: (
            <>
                Un cercle de centre <F>O</F> et de rayon <F>5</F>, et une droite <F>(Δ)</F> située à la distance <span className="app-end"><F>3</F></span> de <F>O</F>. Quelle est la position de <F>(Δ)</F> par rapport au cercle, et quelle est la longueur de la corde obtenue ? Puis, d’un point <F>M</F> tel que <F>OM = 13</F>, quelle est la longueur de la tangente ?
            </>
        ),
        steps: [
            <>La distance vaut <F>d = 3</F> et le rayon <span className="app-end"><F>r = 5</F>.</span> Comme <F>3 &lt; 5</F>, la droite est sécante : elle coupe le cercle en deux points.</>,
            <>Soit <F>H</F> le pied de la perpendiculaire abaissée du centre sur la droite, et <F>A</F> l’un des points d’intersection. Le triangle <F>OHA</F> est rectangle en <F>H</F>.</>,
            <>D’après Pythagore : <F>OA² = OH² + AH²</F>, soit <F>25 = 9 + AH²</F>, donc <F>AH² = 16</F> et <F>AH = 4</F>.</>,
            <>La perpendiculaire abaissée du centre sur la corde passe par son milieu, donc la corde mesure <F>2 × 4 = 8</F>.</>,
            <>Pour la tangente menée de <F>M</F> : soit <F>A</F> le point de contact. Le triangle <F>OMA</F> est rectangle en <F>A</F>, car la tangente est perpendiculaire au rayon.</>,
            <>D’après Pythagore : <F>OM² = OA² + MA²</F>, soit <F>169 = 25 + MA²</F>, donc <F>MA² = 144</F> et <F>MA = 12</F>.</>,
            <>La deuxième tangente menée de <F>M</F> a la même longueur, <F>12</F>, car les deux tangentes menées d’un point extérieur sont égales.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Un cercle de rayon <F>4</F>, et une droite située à la distance <span className="app-end"><F>6</F></span> du centre. Combien de points communs ont-ils ?</>,
            hint: <>Comparez la distance <F>d</F> au rayon <F>r</F>.</>,
            answer: <>Comme <F>6 &gt; 4</F>, c’est-à-dire <F>d &gt; r</F>, la droite est extérieure au cercle. Le nombre de points communs est zéro.</>,
            accept: m3.exercises[0].accept,
            target: m3.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>Un cercle de rayon <F>5</F>, et une droite située à la distance <span className="app-end"><F>5</F></span> du centre. Combien de points communs ont-ils ?</>,
            hint: <>Attention au cas où la distance et le rayon sont égaux.</>,
            answer: <>Comme <F>d = r = 5</F>, la droite est tangente au cercle. Il y a un seul point commun.</>,
            accept: m3.exercises[1].accept,
            target: m3.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>Une corde d’un cercle de rayon <F>10</F> est située à la distance <span className="app-end"><F>6</F></span> du centre. Quelle est la longueur de cette corde ?</>,
            hint: <>Utilisez le triangle rectangle : le rayon est son hypoténuse et la distance du centre à la corde est un côté de l’angle droit. Puis doublez le résultat.</>,
            answer: (
                <>
                    La moitié de la corde vaut <F>√(100 − 36) = √64 = 8</F>, donc la corde mesure <span className="app-end"><F>16</F>.</span>
                </>
            ),
            accept: m3.exercises[2].accept,
            target: m3.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>D’un point <F>M</F> extérieur à un cercle de rayon <F>5</F>, on sait que <span className="app-end"><F>OM = 13</F>.</span> Quelle est la longueur de la tangente menée de <F>M</F> au cercle ?</>,
            hint: <>Le triangle <F>OMA</F> est rectangle au point de contact : utilisez Pythagore.</>,
            answer: (
                <>
                    <F>MA² = OM² − OA² = 169 − 25 = 144</F>, donc la tangente mesure <F>MA = 12</F>.
                </>
            ),
            accept: m3.exercises[3].accept,
            target: m3.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>Un cercle de centre <F>O</F>, et une droite tangente en un point <span className="app-end"><F>A</F>.</span> Quelle est la mesure de l’angle entre le rayon <F>[OA]</F> et cette droite ? Donnez la mesure en degrés.</>,
            hint: <>Propriété de la tangente au point de contact.</>,
            answer: <>La tangente est perpendiculaire au rayon au point de contact : l’angle est droit, il mesure 90 degrés.</>,
            accept: m3.exercises[4].accept,
            target: m3.exercises[4].target,
        },
    ],
    examIncluded: m3.examIncluded,
    examLead: <>La troisième unité figure au programme de l’examen de la classe de 9e selon la dernière liste officielle publiée.</>,
};
