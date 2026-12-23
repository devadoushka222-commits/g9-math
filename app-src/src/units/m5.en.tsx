import React from 'react';
import { F, Lesson } from '../lesson';
import { m5Figures } from './m5-figures';
import { m5 } from './m5';

/* English version of unit 5. Arabic original: m5.tsx. French version: m5.fr.tsx.
   Accepted answers come from the Arabic exercise so the three languages agree. */

export const m5en: Lesson = {
    title: 'Straight lines in a coordinate plane',
    fact: 'Mathematics · Unit 5 · Straight lines in a coordinate plane',
    intro:
        'This unit covers the equation of a straight line in a coordinate plane, its gradient and its y-intercept, then the conditions for two lines to be parallel or perpendicular. It ends with five exercises checked instantly.',
    figures: m5Figures,
    explain: [
        'In a coordinate plane a straight line is described by an equation linking the x-coordinate and the y-coordinate: every point on the line satisfies the equation, and every point that satisfies it lies on the line.',
        'The usual form is y = mx + p: the number m is the gradient, meaning how steep the line is, and p is the y-coordinate of the point where the line crosses the y-axis.',
        'If the line passes through the origin O then p = 0 and the equation becomes y = mx, which is the proportionality studied in the previous unit.',
        'The gradient is found from two points: the difference in y-coordinates divided by the difference in x-coordinates, and this number is the same all along the line.',
        'Two parallel lines have the same gradient, and two perpendicular lines have gradients whose product is −1. A line parallel to the y-axis has equation x = c and its gradient is not defined.',
    ],
    terms: [
        { name: 'Orthonormal coordinate system', def: <>Two perpendicular axes crossing at the origin <F>O</F>, with the same unit on both axes.</> },
        { name: 'x-axis', def: 'The horizontal axis, on which the x-coordinate is read.' },
        { name: 'y-axis', def: 'The vertical axis, on which the y-coordinate is read.' },
        { name: 'Coordinates of a point', def: <>The pair <F>(x, y)</F>: the x-coordinate <F>x</F> then the y-coordinate <span className="app-end"><F>y</F>.</span></> },
        { name: 'Equation of a line', def: <>A relation between <F>x</F> and <F>y</F> that is true for every point of the line, and for no other point.</> },
        { name: 'Gradient', sym: 'm', def: 'A number measuring how steep the line is compared with the x-axis. It is also called the slope.' },
        { name: 'y-intercept', sym: 'p', def: 'The y-coordinate of the point where the line crosses the y-axis.' },
    ],
    mistake: {
        wrong: (
            <>
                Mixing up the gradient and the y-intercept, working the gradient out upside down by dividing the difference in x-coordinates by the
                difference in y-coordinates, or assuming every line passes through the origin.
            </>
        ),
        fix: (
            <>
                The gradient is the difference in y-coordinates divided by the difference in x-coordinates, and <F>p</F> is the y-coordinate of the
                point where the line crosses the y-axis. To check an equation, put the coordinates of a point of the line into it: if the equation is
                false, the equation is wrong.
            </>
        ),
    },
    rules: [
        <>Every line not parallel to the y-axis has an equation of the form <F>y = mx + p</F>, where <F>m</F> is the gradient and <F>p</F> the y-intercept.</>,
        <>The gradient of the line through <F>A(xA, yA)</F> and <F>B(xB, yB)</F>, with <F>xA ≠ xB</F>, is <F>m = (yB − yA)/(xB − xA)</F>.</>,
        <>A line parallel to the y-axis has equation <F>x = c</F>; a line parallel to the x-axis has equation <F>y = c</F> and its gradient is zero.</>,
        <>Two lines not parallel to the y-axis are parallel if and only if they have the same gradient, that is <F>m = m′</F>.</>,
        <>Two lines are perpendicular if and only if the product of their gradients is <F>−1</F>, that is <F>m × m′ = −1</F>.</>,
        <>To find <F>p</F>, put the coordinates of a point of the line into <F>y = mx + p</F> and solve the equation for <span className="app-end"><F>p</F>.</span></>,
    ],
    example: {
        prompt: (
            <>
                In a coordinate plane, <F>A(2, 1)</F> and <span className="app-end"><F>B(6, 5)</F>.</span> What is the equation of the line <F>(AB)</F>? Does the point <F>C(9, 8)</F> lie on it? And what is the equation of the line through <F>A</F> perpendicular to <F>(AB)</F>?
            </>
        ),
        steps: [
            <>Find the gradient: <F>m = (5 − 1)/(6 − 2) = 4/4 = 1</F>.</>,
            <>So the equation has the form <F>y = x + p</F>; put in the coordinates of <F>A</F>: <F>1 = 2 + p</F>, so <F>p = −1</F>.</>,
            <>The equation of <F>(AB)</F> is <F>y = x − 1</F>.</>,
            <>Check with <F>B</F>: <F>6 − 1 = 5</F>, which is the y-coordinate of <F>B</F>, so the calculation is right.</>,
            <>Check with <F>C(9, 8)</F>: <F>9 − 1 = 8</F>, so <F>C</F> lies on the line.</>,
            <>The perpendicular to <F>(AB)</F> has gradient <F>m′</F> with <F>1 × m′ = −1</F>, so <F>m′ = −1</F>.</>,
            <>Its equation is <F>y = −x + p</F>; putting in <F>A</F>: <F>1 = −2 + p</F>, so <F>p = 3</F> and the equation is <F>y = −x + 3</F>.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>What is the gradient of the line with equation <F>y = 3x − 5</F>?</>,
            hint: <>In the form <F>y = mx + p</F>, the number multiplying <F>x</F> is the gradient.</>,
            answer: <>The equation has the form <F>y = mx + p</F>, so the gradient is <F>m = 3</F> and the y-intercept is <F>p = −5</F>.</>,
            accept: m5.exercises[0].accept,
            target: m5.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>What is the gradient of the line <F>(AB)</F> with <F>A(1, 4)</F> and <F>B(3, 10)</F>?</>,
            hint: <>Use <F>m = (yB − yA)/(xB − xA)</F>.</>,
            answer: <><F>m = (10 − 4)/(3 − 1) = 6/2 = 3</F>.</>,
            accept: m5.exercises[1].accept,
            target: m5.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>Are the lines <F>y = 2x + 1</F> and <F>y = 2x − 7</F> parallel?</>,
            hint: <>Compare the gradients.</>,
            answer: <>The gradients are equal, <F>2 = 2</F>, so the lines are parallel. The different <F>p</F> means they are separate lines, not the same line.</>,
            accept: m5.exercises[2].accept,
            target: m5.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>Are the lines <F>y = 3x + 2</F> and <F>y = −(1/3)x + 1</F> perpendicular?</>,
            hint: <>Work out the product of the gradients.</>,
            answer: <>The product of the gradients is <F>3 × (−1/3) = −1</F>, so the condition holds and the lines are perpendicular.</>,
            accept: m5.exercises[3].accept,
            target: m5.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>A line has gradient <F>2</F> and passes through the point <span className="app-end"><F>A(3, 5)</F>.</span> What is the y-intercept <F>p</F>?</>,
            hint: <>Put <F>x = 3</F> and <F>y = 5</F> into <F>y = 2x + p</F>.</>,
            answer: <><F>5 = 2 × 3 + p</F>, that is <F>5 = 6 + p</F>, so <F>p = −1</F> and the equation of the line is <span className="app-end"><F>y = 2x − 1</F>.</span></>,
            accept: m5.exercises[4].accept,
            target: m5.exercises[4].target,
        },
    ],
    examIncluded: m5.examIncluded,
    examLead: <>The fifth unit is on the grade 9 exam syllabus according to the last published official list.</>,
};
