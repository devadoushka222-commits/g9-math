import React from 'react';
import { F, Lesson } from '../lesson';
import { m8Figures } from './m8-figures';
import { m8 } from './m8';

/* English version of unit 8. Arabic original: m8.tsx. French version: m8.fr.tsx.
   Accepted answers come from the Arabic exercise so the three languages agree. */

export const m8en: Lesson = {
    title: 'Trigonometric ratios',
    fact: 'Mathematics · Unit 8 · Trigonometric ratios',
    intro:
        'This unit covers the sine, cosine and tangent of an acute angle, their properties, and the link between the tangent and the gradient of a line in a coordinate plane. It ends with five exercises checked instantly.',
    figures: m8Figures,
    explain: [
        'Trigonometric ratios are numbers that link an acute angle in a right-angled triangle to the lengths of its sides, so knowing the angle is enough to know the ratios.',
        'The hypotenuse is the longest side, the one facing the right angle. For a given acute angle, the opposite side is the one that does not pass through its vertex, and the adjacent side is the other side, which is not the hypotenuse.',
        'The sine of an angle is the opposite side over the hypotenuse, the cosine is the adjacent side over the hypotenuse, and the tangent is the opposite side over the adjacent side, which is also the sine divided by the cosine.',
        'Two key properties: sin²α + cos²α = 1 for every acute angle, and the ratios do not change when the triangle grows or shrinks, because they depend only on the angle.',
        'In a coordinate plane, the tangent of the angle a line makes with the x-axis equals the gradient of that line.',
    ],
    terms: [
        { name: 'Right-angled triangle', def: <>A triangle with a right angle, that is an angle of <F>90°</F>.</> },
        { name: 'Hypotenuse', def: 'The side opposite the right angle; it is the longest side of a right-angled triangle.' },
        { name: 'Side opposite an angle', def: 'The side that does not pass through the vertex of that angle.' },
        { name: 'Side adjacent to an angle', def: 'One of the two sides of the angle, other than the hypotenuse.' },
        { name: 'Sine of an angle', sym: 'sin', def: 'The side opposite the angle divided by the hypotenuse.' },
        { name: 'Cosine of an angle', sym: 'cos', def: 'The side adjacent to the angle divided by the hypotenuse.' },
        { name: 'Tangent of an angle', sym: 'tan', def: 'The side opposite the angle divided by the side adjacent to it.' },
    ],
    mistake: {
        wrong: (
            <>
                Mixing up the opposite side and the adjacent side, putting the hypotenuse underneath and then on top, or thinking that the ratios change
                with the size of the triangle.
            </>
        ),
        fix: (
            <>
                Find the right angle and the hypotenuse first, then the two sides for the angle you need: the opposite side does not pass through its vertex,
                the adjacent side does. And remember that <F>sin²α + cos²α = 1</F> always holds, which helps you spot a mistake.
            </>
        ),
    },
    rules: [
        <>In a right-angled triangle, for an acute angle <F>α</F>: <F>sin α = opposite/hypotenuse</F>, <F>cos α = adjacent/hypotenuse</F> and <F>tan α = opposite/adjacent</F>.</>,
        <>The tangent of an angle is its sine divided by its cosine: <F>tan α = sin α / cos α</F>.</>,
        <>For every acute angle: <F>sin²α + cos²α = 1</F>, which gives one ratio when the other is known.</>,
        <>The ratios depend only on the angle, not on the size of the triangle: two similar triangles have the same ratios for their equal angles.</>,
        <>For an acute angle <F>α</F>: <F>0 &lt; sin α &lt; 1</F>, <F>0 &lt; cos α &lt; 1</F> and <F>tan α &gt; 0</F>.</>,
        <>In a coordinate plane, if <F>A(x ; y)</F> is a point of the line <F>(OA)</F> other than <F>O</F>, the tangent of the angle <F>(OA)</F> makes with the x-axis is <F>y/x</F>, which is the gradient of the line.</>,
    ],
    example: {
        prompt: (
            <>
                Triangle <F>ABC</F> is right-angled at <F>B</F>, with <F>AB = 3</F>, <F>BC = 4</F> and <span className="app-end"><F>AC = 5</F>.</span> Work out <F>sin A</F>, <F>cos A</F> and <F>tan A</F>, then <F>tan C</F>, and check the relation <span className="app-end"><F>sin²A + cos²A = 1</F>.</span>
            </>
        ),
        steps: [
            <>The right angle is at <F>B</F>, so the hypotenuse is <F>[AC]</F>, of length <F>5</F>.</>,
            <>For angle <F>A</F>: the opposite side is <F>[BC]</F>, of length <F>4</F>, and the adjacent side is <F>[AB]</F>, of length <F>3</F>.</>,
            <>So <F>sin A = 4/5 = 0.8</F> and <F>cos A = 3/5 = 0.6</F>.</>,
            <>And <F>tan A = 4/3 ≈ 1.33</F>, which is also <F>0.8/0.6</F>.</>,
            <>Check: <F>0.8² + 0.6² = 0.64 + 0.36 = 1</F>, so the relation holds.</>,
            <>For angle <F>C</F>: the opposite side is <F>[AB]</F>, of length <F>3</F>, and the adjacent side is <F>[BC]</F>, of length <F>4</F>, so <F>tan C = 3/4 = 0.75</F>.</>,
            <>And if we draw in a coordinate plane the line through <F>O</F> and <F>A(2 ; 6)</F>, the tangent of its angle with the x-axis is <F>6/2 = 3</F>, which is its gradient.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Triangle <F>ABC</F> is right-angled at <F>B</F>, with <F>AB = 3</F>, <F>BC = 4</F> and <span className="app-end"><F>AC = 5</F>.</span> What is <F>sin A</F>?</>,
            hint: <>The side opposite angle <F>A</F> is <F>[BC]</F>, and the hypotenuse is <F>[AC]</F>.</>,
            answer: <><F>sin A = BC/AC = 4/5 = 0.8</F>.</>,
            accept: m8.exercises[0].accept,
            target: m8.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>In the same triangle, what is <F>cos A</F>?</>,
            hint: <>The side adjacent to angle <F>A</F> is <F>[AB]</F>, and the hypotenuse is <F>[AC]</F>.</>,
            answer: <><F>cos A = AB/AC = 3/5 = 0.6</F>.</>,
            accept: m8.exercises[1].accept,
            target: m8.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>In the same triangle, what is <F>tan C</F>?</>,
            hint: <>For angle <F>C</F>: the opposite side is <F>[AB]</F> and the adjacent side is <F>[BC]</F>.</>,
            answer: <><F>tan C = AB/BC = 3/4 = 0.75</F>.</>,
            accept: m8.exercises[2].accept,
            target: m8.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>If <F>sin α = 0.6</F> and <F>α</F> is an acute angle, what is <F>cos α</F>?</>,
            hint: <>Use <F>sin²α + cos²α = 1</F>.</>,
            answer: <><F>cos²α = 1 − 0.36 = 0.64</F>, and since <F>α</F> is acute its cosine is positive, so <F>cos α = 0.8</F>.</>,
            accept: m8.exercises[3].accept,
            target: m8.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>In a coordinate plane, the line <F>(OA)</F> passes through the origin <F>O</F> and through the point <span className="app-end"><F>A(1 ; 2)</F>.</span> What is the tangent of the angle it makes with the x-axis?</>,
            hint: <>The tangent of the angle is <F>y/x</F>, which is the gradient.</>,
            answer: <><F>tan α = y/x = 2/1 = 2</F>, which is the gradient of the line <span className="app-end"><F>(OA)</F>.</span></>,
            accept: m8.exercises[4].accept,
            target: m8.exercises[4].target,
        },
    ],
    examIncluded: m8.examIncluded,
    examLead: <>The eighth unit appears in the last published list, but only its first part, the acute angles, not the rest of its parts.</>,
};
