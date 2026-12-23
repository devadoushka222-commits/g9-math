import React from 'react';
import { F, Lesson } from '../lesson';
import { m7Figures } from './m7-figures';
import { m7 } from './m7';

/* English version of unit 7. Arabic original: m7.tsx. French version: m7.fr.tsx.
   Accepted answers come from the Arabic exercise so the three languages agree. */

export const m7en: Lesson = {
    title: 'Coordinate geometry',
    fact: 'Mathematics · Unit 7 · Coordinate geometry',
    intro:
        'This unit covers the equation of a line through a point with a known gradient, the length of a segment in a coordinate plane and the midpoint of a segment. It ends with five exercises checked instantly.',
    figures: m7Figures,
    explain: [
        'Coordinate geometry solves geometry problems with arithmetic: every point has two coordinates, so figures turn into numbers we can calculate with.',
        'From two points we get the length with a square root, the midpoint with the average of the coordinates, and the gradient with the difference in y-coordinates divided by the difference in x-coordinates.',
        'The equation of a line comes from one point and the gradient: y = m(x − xA) + yA, which we then expand into the form y = mx + p.',
        'To test whether a point lies on a line, put its x-coordinate into the equation and compare the result with its y-coordinate: if the two are equal, the point is on the line.',
        'The lengths give the type of triangle: the converse of Pythagoras shows a right angle, and two equal lengths show an isosceles triangle.',
    ],
    terms: [
        { name: 'Coordinate plane', def: <>Two perpendicular axes, with the origin <F>O</F> and the same unit on both axes.</> },
        { name: 'Coordinates of a point', def: <>The pair <F>(x ; y)</F> that fixes the position of the point in the plane.</> },
        { name: 'Gradient', sym: 'm', def: 'A number measuring how steep the line is compared with the x-axis.' },
        { name: 'Equation of a line', def: <>The form <F>y = mx + p</F> that every point of the line satisfies.</> },
        { name: 'Length of a segment', def: <>The distance between the two ends of the segment; in a coordinate plane it is the square root of the sum of the squares of the differences in coordinates.</> },
        { name: 'Midpoint of a segment', def: <>The point <F>I</F> that splits <F>[AB]</F> into two equal parts.</> },
        { name: 'Lying on a line', def: <>Saying that a point lies on a line means that its coordinates satisfy the equation of that line.</> },
    ],
    mistake: {
        wrong: (
            <>
                Forgetting the square root and leaving the answer squared, subtracting the coordinates the other way round so the gradient comes out with the wrong
                sign, or putting the y-coordinate in place of the x-coordinate when testing a point.
            </>
        ),
        fix: (
            <>
                Write the formula before substituting, always subtract “second minus first” on top and underneath, and do not forget the square root for a length.
                To test a point, put in its x-coordinate and compare with its y-coordinate.
            </>
        ),
    },
    rules: [
        <>The equation of the line with gradient <F>m</F> through <F>A(xA ; yA)</F> is <F>y = m(x − xA) + yA</F>, which expands into <F>y = mx + p</F>.</>,
        <>In a coordinate plane the length of segment <F>[AB]</F> is <F>AB = √((xB − xA)² + (yB − yA)²)</F>.</>,
        <>The midpoint of <F>[AB]</F> is the point <F>I</F> with coordinates <F>((xA + xB)/2 ; (yA + yB)/2)</F>.</>,
        <>A point lies on a line if its coordinates satisfy the equation of the line, and not otherwise.</>,
        <>The gradient of the line through two known points is <F>m = (yB − yA)/(xB − xA)</F>, with <F>xA ≠ xB</F>.</>,
        <>The lengths give the type of triangle: if <F>AB² = AC² + BC²</F> it is right-angled at <F>C</F>, and if two sides are equal it is isosceles.</>,
    ],
    example: {
        prompt: (
            <>
                In a coordinate plane, <F>A(1 ; 2)</F> and <span className="app-end"><F>B(4 ; 6)</F>.</span> What is the length <F>[AB]</F>? What is its midpoint? What is the equation of the line <F>(AB)</F>? And does the point <F>B</F> lie on the line through <F>A</F> with gradient <F>2</F>?
            </>
        ),
        steps: [
            <>Length <F>[AB]</F>: <F>AB = √((4 − 1)² + (6 − 2)²) = √(9 + 16) = √25 = 5</F>.</>,
            <>Midpoint of <F>[AB]</F>: <F>I((1 + 4)/2 ; (2 + 6)/2)</F>, that is <F>I(2.5 ; 4)</F>.</>,
            <>Gradient of <F>(AB)</F>: <F>m = (6 − 2)/(4 − 1) = 4/3</F>.</>,
            <>Equation of <F>(AB)</F> from point <F>A</F>: <F>y = (4/3)(x − 1) + 2</F>.</>,
            <>After expanding: <F>y = (4/3)x − 4/3 + 2 = (4/3)x + 2/3</F>.</>,
            <>Check with <F>B</F>: <F>(4/3) × 4 + 2/3 = 16/3 + 2/3 = 18/3 = 6</F>, which is the y-coordinate of <F>B</F>, so the calculation is right.</>,
            <>The line through <F>A</F> with gradient <F>2</F>: <span className="app-end"><F>y = 2(x − 1) + 2 = 2x</F>.</span> At <F>x = 4</F> we get <F>y = 8</F>, and <F>8 ≠ 6</F>, so <F>B</F> is not on it.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>What is the length of segment <F>[AB]</F> with <F>A(0 ; 0)</F> and <F>B(3 ; 4)</F>?</>,
            hint: <>Put the numbers into the length formula: the square of the difference in x plus the square of the difference in y, then the square root.</>,
            answer: <><F>AB = √(3² + 4²) = √(9 + 16) = √25 = 5</F>.</>,
            accept: m7.exercises[0].accept,
            target: m7.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>What is the length of segment <F>[AB]</F> with <F>A(1 ; 1)</F> and <F>B(4 ; 5)</F>?</>,
            hint: <>The difference in x-coordinates is <F>3</F>, the difference in y-coordinates is <F>4</F>.</>,
            answer: <><F>AB = √((4 − 1)² + (5 − 1)²) = √(9 + 16) = √25 = 5</F>.</>,
            accept: m7.exercises[1].accept,
            target: m7.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>What is the x-coordinate of the midpoint of segment <F>[AB]</F> with <F>A(2 ; 3)</F> and <F>B(6 ; 7)</F>? Write the number only.</>,
            hint: <>The x-coordinate of the midpoint is half the sum of the x-coordinates.</>,
            answer: <>The x-coordinate of the midpoint is <F>(2 + 6)/2 = 4</F> and its y-coordinate is <F>(3 + 7)/2 = 5</F>, so the midpoint is <F>(4 ; 5)</F>.</>,
            accept: m7.exercises[2].accept,
            target: m7.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>A line with gradient <F>3</F> passes through the point <span className="app-end"><F>A(2 ; 1)</F>.</span> What is <F>p</F> in its equation <F>y = 3x + p</F>?</>,
            hint: <>Use <F>y = m(x − xA) + yA</F> and then expand.</>,
            answer: <><F>y = 3(x − 2) + 1 = 3x − 6 + 1 = 3x − 5</F>, so <F>p = −5</F>.</>,
            accept: m7.exercises[3].accept,
            target: m7.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>The line through <F>A(2 ; 5)</F> has gradient <span className="app-end"><F>−1</F>.</span> Does the point <F>B(4 ; 3)</F> lie on it?</>,
            hint: <>Write the equation first, then put in the x-coordinate of <F>B</F> and compare with its y-coordinate.</>,
            answer: <>The equation is <span className="app-end"><F>y = −(x − 2) + 5 = −x + 7</F>.</span> At <F>x = 4</F> we get <F>y = 3</F>, which is the y-coordinate of <F>B</F>, so the point lies on the line.</>,
            accept: m7.exercises[4].accept,
            target: m7.exercises[4].target,
        },
    ],
    examIncluded: m7.examIncluded,
    examLead: <>The seventh unit is on the grade 9 exam syllabus according to the last published official list.</>,
};
