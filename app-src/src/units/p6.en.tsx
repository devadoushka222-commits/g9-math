import React from 'react';
import { F, Lesson } from '../lesson';
import { p6Figures } from './p6-figures';
import { p6 } from './p6';

/* English version of physics unit 6. The Arabic original is p6.tsx; the French version is p6.fr.tsx. */

export const p6en: Lesson = {
    title: 'Lenses',
    fact: 'Physics · Chapter 6 · Lenses',
    intro:
        'This chapter presents the converging and diverging lens, the optical centre, the optical axis, the focus and the focal length, and how a converging lens forms an image. It ends with five exercises checked instantly.',
    figures: p6Figures,
    explain: [
        'A lens is a transparent body bounded by two spherical surfaces; it is either converging, thicker in the middle, or diverging, thinner in the middle.',
        <>The optical centre <F>O</F> is the centre of the lens, the optical axis is the line perpendicular to the lens through that centre, and rays passing through <F>O</F> are not deviated.</>,
        <>The focus <F>F</F> is the point where rays arriving parallel to the optical axis gather in a converging lens, and the focal length <F>f</F> is the distance between <F>O</F> and <F>F</F>.</>,
        'To construct the image with a converging lens, draw two rays: one parallel to the optical axis, which leaves the lens through the focus, and one through the optical centre, which is not deviated; they meet at the image point.',
        'If the object is further away than the focus, the image is real and inverted and can be caught on a screen; if it sits at the focus, the rays leave parallel and no image forms.',
    ],
    terms: [
        { name: 'Lens', def: 'A transparent body bounded by at least two spherical surfaces, which changes the path of the light rays passing through it.' },
        { name: 'Converging lens', def: 'A lens thicker at the centre than at the edge; it gathers parallel rays into a single point.' },
        { name: 'Diverging lens', def: 'A lens thinner at the centre than at the edge; it spreads parallel rays apart.' },
        { name: 'Optical centre', sym: 'O', def: 'The centre of the lens; rays passing through it are not deviated.' },
        { name: 'Optical axis', def: <>The line perpendicular to the lens passing through its optical centre <F>O</F>.</> },
        { name: 'Focus', sym: 'F', def: 'The point where rays arriving parallel to the optical axis gather in a converging lens.' },
        { name: 'Focal length', sym: 'f', def: <>The distance between the optical centre <F>O</F> and the focus <F>F</F>, in metres or centimetres.</> },
        { name: 'Real image', def: 'An image formed where the rays themselves meet after the lens; it can be caught on a screen.' },
    ],
    mistake: {
        wrong: (
            <>
                Thinking rays through the optical centre are deviated, that a real image cannot be caught on a screen, or placing the focus on the edge of the lens instead of on the optical axis.
            </>
        ),
        fix: (
            <>
                A ray through the optical centre <F>O</F> carries straight on, and a real image forms where the rays themselves meet, so it can be caught on a screen. The focus lies on the optical axis at a distance <F>f</F> from <F>O</F>, not on the edge of the lens.
            </>
        ),
    },
    rules: [
        <>A converging lens is thicker at the centre; it gathers parallel rays at its focus <F>F</F>.</>,
        'A diverging lens is thinner at the centre; it spreads parallel incoming rays apart.',
        <>A ray through the optical centre <F>O</F> is not deviated, and a ray parallel to the optical axis leaves a converging lens through the focus.</>,
        'The focal length is the distance between the optical centre and the focus; the smaller it is, the more strongly the lens gathers rays.',
        <>If the object is further away than the focal length, a converging lens gives a real, inverted image that can be caught on a screen.</>,
        <>If the object is at the focus <F>F</F>, the rays leave parallel and no image forms.</>,
        'The further the object moves from the lens, the closer to the focus the image sits and the smaller it becomes.',
    ],
    example: {
        prompt: (
            <>
                A converging lens has a focal length of <F>10 cm</F>, and a candle is placed on the optical axis at <F>30 cm</F> from its optical centre. How is the image constructed, and what are its properties?
            </>
        ),
        steps: [
            <>Draw the optical axis and the lens, and mark the optical centre <F>O</F> and the two foci at <F>10 cm</F> from <F>O</F> on the axis.</>,
            'Draw a ray leaving the top of the candle parallel to the optical axis; after the lens it passes through the focus.',
            <>Draw a second ray from the top of the candle through the optical centre <F>O</F>; this ray is not deviated.</>,
            'The two rays cross after the lens at one point: that is the image of the top of the candle.',
            'The image is real, because the rays really cross after the lens, and it can be caught on a screen.',
            'The image is inverted, because the two rays crossed before moving away from the optical axis.',
            'The image is smaller than the candle, because the candle stands at three times the focal length.',
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>A lens is thicker at the centre than at the edge: is it converging or diverging?</>,
            hint: <>A thick centre gathers the rays.</>,
            answer: <>Converging, because a thicker centre gathers parallel rays at the focus.</>,
            accept: [...p6.exercises[0].accept, 'converging', 'convergent'],
        },
        {
            n: 2,
            prompt: <>Where do rays arriving parallel to the optical axis gather in a converging lens?</>,
            hint: <>The point where these rays gather has a special name.</>,
            answer: <>At the focus <F>F</F>, on the optical axis at a distance <F>f</F> from the optical centre.</>,
            accept: [...p6.exercises[1].accept, 'focus', 'the focus', 'at the focus', 'focal point'],
        },
        {
            n: 3,
            prompt: <>The ray that passes through the optical centre <F>O</F> of the lens: is it deviated?</>,
            hint: <>The optical centre is a special point of the lens.</>,
            answer: <>No, it carries straight on without deviation.</>,
            accept: [...p6.exercises[2].accept, 'no', 'no it is not', 'it is not deviated', 'not deviated', 'no deviation'],
        },
        {
            n: 4,
            prompt: <>An object is placed at the focus of a converging lens. Does an image form?</>,
            hint: <>In this case the rays leave parallel.</>,
            answer: <>No image forms, because the rays leave parallel and do not cross.</>,
            accept: [...p6.exercises[3].accept, 'no', 'no image', 'none', 'no image forms'],
        },
        {
            n: 5,
            prompt: <>An image that can be caught on a screen: is it real or virtual?</>,
            hint: <>A screen catches the rays themselves.</>,
            answer: <>Real, because the rays really cross at the image point.</>,
            accept: [...p6.exercises[4].accept, 'real', 'the real'],
        },
    ],
    examIncluded: p6.examIncluded,
    examLead: <>The sixth chapter is not on the grade 9 examination list according to the last published official list.</>,
    caveat: <>The sections of this chapter are not yet set out in the document of the Educational Research and Development Centre, which lists chapter titles only, so they need a teacher’s review. Part 3 of this chapter (divergence of a thin lens) is excluded.</>,
};
