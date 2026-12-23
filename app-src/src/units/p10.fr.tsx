import React from 'react';
import { F, Lesson } from '../lesson';
import { p10Figures } from './p10-figures';
import { p10 } from './p10';

/* French version of physics unit 10. The Arabic original is p10.tsx; the English version is p10.en.tsx. */

export const p10fr: Lesson = {
    title: 'La pression dans les liquides',
    fact: 'Physique · Chapitre 10 · Pression dans les liquides',
    intro:
        'Ce chapitre présente la pression et son unité, la pression à l’intérieur d’un liquide et sa relation avec la profondeur, les vases communicants et le principe de Pascal. Il se termine par cinq exercices corrigés aussitôt.',
    figures: p10Figures,
    explain: [
        'La pression est la force pressante exercée perpendiculairement sur l’unité de surface ; son unité est le pascal : un newton par mètre carré.',
        <>Elle se calcule par <F>P = F ÷ S</F> : la même force sur une surface plus petite donne une pression plus grande.</>,
        <>Dans un liquide au repos, la pression augmente avec la profondeur et se calcule par <F>P = ρ × g × h</F> ; elle ne dépend ni de la forme du récipient ni de la quantité de liquide.</>,
        'La surface d’un liquide au repos est horizontale, et dans des vases communicants elle se stabilise au même niveau horizontal dans tous les vases, quelle que soit leur forme.',
        <>Selon le principe de Pascal, une pression appliquée à un liquide enfermé se transmet intégralement à tous ses points : c’est le fondement de la presse hydraulique.</>,
    ],
    terms: [
        { name: 'La pression', sym: 'P', def: <>La force pressante exercée perpendiculairement sur l’unité de surface : <F>P = F ÷ S</F>.</> },
        { name: 'Le pascal', sym: 'Pa', def: <>Unité de pression, avec <F>1 Pa = 1 N/m²</F> ; on emploie aussi le kilopascal et le bar.</> },
        { name: 'La force pressante', sym: 'F', def: 'Une force perpendiculaire à la surface, répartie sur son étendue.' },
        { name: 'La surface pressée', sym: 'S', def: 'L’aire de la surface sur laquelle se répartit la force pressante, en mètres carrés.' },
        { name: 'Pression du liquide', def: 'Pression due au poids du liquide au-dessus du point ; elle augmente avec la profondeur.' },
        { name: 'Les vases communicants', def: 'Des récipients de formes différentes reliés par un liquide, dont la surface se stabilise au même niveau horizontal.' },
        { name: 'Le principe de Pascal', def: 'Une pression appliquée à un liquide enfermé se transmet intégralement à tous les points du liquide.' },
    ],
    mistake: {
        wrong: (
            <>
                Diviser la surface par la force au lieu de diviser la force par la surface, croire que la pression dans un liquide dépend de la quantité de liquide ou de la forme du récipient, ou confondre pression relative et pression totale.
            </>
        ),
        fix: (
            <>
                La pression vaut <F>P = F ÷ S</F> en pascals, et dans un liquide <F>P = ρ × g × h</F> dépend de la profondeur et de la masse volumique, pas de la forme du récipient. La pression totale est la pression atmosphérique plus la pression relative <F>ρ × g × h</F>.
            </>
        ),
    },
    rules: [
        <>La pression est la force pressante divisée par la surface : <F>P = F ÷ S</F>, en pascals.</>,
        'À force égale, plus la surface est grande, plus la pression est petite ; plus la surface est petite, plus la pression est grande.',
        <>Dans un liquide au repos, la pression relative à la profondeur <F>h</F> se calcule par <F>P = ρ × g × h</F>.</>,
        'La pression dans un liquide ne dépend ni de la forme du récipient ni de la quantité de liquide, mais de la profondeur et de la masse volumique du liquide.',
        'La surface d’un liquide au repos est horizontale, et dans des vases communicants elle se stabilise au même niveau horizontal dans tous les vases.',
        'Selon le principe de Pascal, une augmentation de pression en un point d’un liquide enfermé se transmet intégralement à tous ses points : c’est le fondement de la presse hydraulique.',
        <>La pression totale à la profondeur <F>h</F> est la pression atmosphérique plus <F>ρ × g × h</F>.</>,
    ],
    example: {
        prompt: (
            <>
                Un réservoir d’eau a une profondeur de <F>3 m</F> et la masse volumique de l’eau est <F>1000 kg/m³</F>. Calculez la pression relative au fond du réservoir, puis la force pressante sur une plaque de surface <F>0,02 m²</F> posée au fond. (prendre <F>g = 9,8 N/kg</F>)
            </>
        ),
        steps: [
            <>Les données : <F>h = 3 m</F>, <F>ρ = 1000 kg/m³</F>, <F>g = 9,8 N/kg</F> et <F>S = 0,02 m²</F>.</>,
            <>Pression relative : <F>P = ρ × g × h = 1000 × 9,8 × 3</F>.</>,
            <>Donc <F>P = 29400 Pa</F>, soit environ <F>29,4 kPa</F>.</>,
            <>Force pressante : de <F>P = F ÷ S</F> on tire <F>F = P × S</F>.</>,
            <>Donc <F>F = 29400 × 0,02 = 588 N</F>, une force importante sur une petite plaque.</>,
            <>La pression totale au fond vaut la pression atmosphérique plus la pression relative, soit environ <F>130 kPa</F>.</>,
            <>Si la profondeur était de <F>6 m</F>, la pression relative doublerait, car elle est proportionnelle à la profondeur.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Une force pressante de <F>60 N</F> s’exerce sur une surface de <F>0,03 m²</F>. Quelle est la pression, en pascals ?</>,
            hint: <>Divisez la force par la surface.</>,
            answer: <><F>P = 60 ÷ 0,03 = 2000 Pa</F></>,
            accept: p10.exercises[0].accept,
            target: p10.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>De l’eau à une profondeur de <F>2 m</F> <F>(ρ = 1000 kg/m³)</F>. Quelle est la pression relative à cette profondeur, en pascals ? (prendre <F>g = 9,8 N/kg</F>)</>,
            hint: <>Utilisez <F>P = ρ × g × h</F>.</>,
            answer: <><F>P = 1000 × 9,8 × 2 = 19600 Pa</F></>,
            accept: p10.exercises[1].accept,
            target: p10.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>Si la surface double et que la force pressante reste la même, que devient la pression ?</>,
            hint: <>La pression est inversement proportionnelle à la surface.</>,
            answer: <>La pression diminue de moitié, car la surface a doublé et la force n’a pas changé.</>,
            accept: [...p10.exercises[2].accept, 'elle diminue de moitie', 'divisee par deux', 'diminue de moitie', 'elle est divisee par deux'],
        },
        {
            n: 4,
            prompt: <>Dans des vases communicants contenant un liquide au repos, comment se situe la surface du liquide dans tous les vases ?</>,
            hint: <>La surface libre d’un liquide au repos est horizontale.</>,
            answer: <>Au même niveau horizontal, quelle que soit la forme des vases.</>,
            accept: [...p10.exercises[3].accept, 'meme niveau', 'au meme niveau', 'meme niveau horizontal', 'horizontal'],
        },
        {
            n: 5,
            prompt: <>Une force pressante de <F>200 N</F> sur une surface de <F>0,5 m²</F>. Quelle est la pression, en pascals ?</>,
            hint: <>Divisez la force par la surface.</>,
            answer: <><F>P = 200 ÷ 0,5 = 400 Pa</F></>,
            accept: p10.exercises[4].accept,
            target: p10.exercises[4].target,
        },
    ],
    examIncluded: p10.examIncluded,
    examLead: <>Le dixième chapitre n’est pas dans la liste de l’examen de la classe de 9e selon la dernière liste officielle publiée.</>,
    caveat: <>Les sections de ce chapitre ne sont pas encore établies sur le document du Centre de recherche et de développement pédagogiques, qui ne présente que les titres des chapitres : elles demandent une relecture par un professeur.</>,
};
