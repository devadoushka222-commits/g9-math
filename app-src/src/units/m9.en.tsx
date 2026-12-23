import React from 'react';
import { F, Lesson } from '../lesson';
import { m9Figures } from './m9-figures';
import { m9 } from './m9';

/* English version of unit 9. Arabic original: m9.tsx. French version: m9.fr.tsx.
   Accepted answers come from the Arabic exercise so the three languages agree. */

export const m9en: Lesson = {
    title: 'System of two equations',
    fact: 'Mathematics · Unit 9 · System of two equations',
    intro:
        'This unit covers a system of two first-degree equations in two unknowns, solving it by substitution and by elimination, and reading the solution on a graph. It ends with five exercises checked instantly.',
    figures: m9Figures,
    explain: [
        'A system of two equations is two first-degree equations in two unknowns, x and y, whose values we look for together, not one after the other.',
        'The solution of the system is a pair (x ; y) that satisfies both equations at the same time; satisfying only one of them is not enough.',
        'By substitution, we express one unknown in terms of the other in one equation, then put it into the second, which leaves a single unknown.',
        'By elimination, we multiply one or both equations by a chosen number so that the coefficients of one unknown become opposite, then add them, and that unknown drops out.',
        'On a graph each equation is a line and the solution is where the lines meet: one point, no point (parallel lines), or infinitely many (the same line).',
    ],
    terms: [
        { name: 'System of two equations', def: <>Two first-degree equations in two unknowns <F>x</F> and <F>y</F>, solved together.</> },
        { name: 'Solution of the system', def: <>Any pair <F>(x ; y)</F> that satisfies both equations at the same time.</> },
        { name: 'Substitution method', def: 'Express one unknown in terms of the other in one equation, then put it into the second.' },
        { name: 'Elimination method', def: 'Multiply the equations by chosen numbers and add them, which removes one unknown.' },
        { name: 'System with a unique solution', def: 'The system satisfied by one pair only, the point where the two lines meet.' },
        { name: 'System with no solution', def: 'The system no pair satisfies; its two lines are parallel and never meet.' },
        { name: 'System with infinitely many solutions', def: 'The system whose two equations match; every pair on that one line satisfies it.' },
    ],
    mistake: {
        wrong: (
            <>
                Solving each equation on its own and getting two different values for the same unknown, checking the pair in only one equation, or slipping
                on signs when substituting or when multiplying an equation.
            </>
        ),
        fix: (
            <>
                The solution is a single pair that satisfies both equations, so always check in both. For elimination, choose the multiplication that makes the
                coefficients opposite, and watch the signs when you multiply by a negative number.
            </>
        ),
    },
    rules: [
        <>The solution is a pair <F>(x ; y)</F> that satisfies both equations, not just one of them.</>,
        <>By substitution: express <F>x</F> in terms of <F>y</F> in one equation, then put it into the other to get an equation in one unknown.</>,
        <>By elimination: multiply each equation by a number so that the coefficients of one unknown are opposite, then add them to remove it.</>,
        <>If the two lines meet at one point, the system has a unique solution: the coordinates of that point.</>,
        <>If the lines have the same gradient, they are parallel and the system has no solution.</>,
        <>If the lines are the same line, the system has infinitely many solutions.</>,
        <>Always check by putting the pair you found into both equations.</>,
    ],
    example: {
        prompt: (
            <>
                Solve the system: <F>2x + 3y = 12</F> and <F>x − y = 1</F>, then check the solution.
            </>
        ),
        steps: [
            <>Express <F>x</F> from the second equation: <F>x = y + 1</F>.</>,
            <>Put it into the first equation: <F>2(y + 1) + 3y = 12</F>.</>,
            <>Expand: <F>2y + 2 + 3y = 12</F>, that is <F>5y + 2 = 12</F>.</>,
            <>Solve: <F>5y = 10</F>, so <F>y = 2</F>.</>,
            <>Go back to the substitution: <F>x = 2 + 1 = 3</F>, so the solution is the pair <F>(3 ; 2)</F>.</>,
            <>Check in the first: <F>2 × 3 + 3 × 2 = 6 + 6 = 12</F>, and in the second: <F>3 − 2 = 1</F>, so the solution is right.</>,
            <>On a graph the two equations are two lines that meet at <F>(3 ; 2)</F>, the only solution of the system.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Solve by substitution the system: <F>x + y = 7</F> and <span className="app-end"><F>x − y = 1</F>.</span> What is <F>x</F>?</>,
            hint: <>Express <F>x = 7 − y</F> and put it into the second equation.</>,
            answer: <><F>x = 7 − y</F>, then <F>7 − y − y = 1</F>, so <F>2y = 6</F> and <F>y = 3</F>, which gives <F>x = 4</F>.</>,
            accept: m9.exercises[0].accept,
            target: m9.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>Solve by elimination the system: <F>2x + y = 11</F> and <span className="app-end"><F>3x − y = 9</F>.</span> What is <F>y</F>?</>,
            hint: <>The coefficients are opposite, so add the two equations straight away.</>,
            answer: <>Adding: <F>5x = 20</F>, so <F>x = 4</F>, and from the first equation <F>y = 11 − 8 = 3</F>.</>,
            accept: m9.exercises[1].accept,
            target: m9.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>Solve the system: <F>y = 2x</F> and <span className="app-end"><F>x + y = 9</F>.</span> What is <F>y</F>?</>,
            hint: <>Replace <F>y</F> with <F>2x</F> in the second equation.</>,
            answer: <><F>x + 2x = 9</F>, so <F>3x = 9</F> and <F>x = 3</F>, which gives <F>y = 6</F>.</>,
            accept: m9.exercises[2].accept,
            target: m9.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>A system has the equations <F>y = 2x + 1</F> and <span className="app-end"><F>y = 2x − 3</F>.</span> How many solutions does it have?</>,
            hint: <>The two lines have the same gradient, so how are they placed?</>,
            answer: <>The lines are parallel because the gradient is the same, <F>2</F>, so they never meet and the system has <F>0</F> solution.</>,
            accept: m9.exercises[3].accept,
            target: m9.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>Four pens and three notebooks cost <F>26</F> dollars, and one pen with one notebook costs <F>7</F> dollars. What does one pen cost, in dollars?</>,
            hint: <>Write the system: <F>4p + 3c = 26</F> and <F>p + c = 7</F>, then express <F>c</F> and substitute.</>,
            answer: <><F>c = 7 − p</F>, so <F>4p + 21 − 3p = 26</F>, which gives <F>p = 5</F> dollars, and the notebook <F>2</F> dollars.</>,
            accept: m9.exercises[4].accept,
            target: m9.exercises[4].target,
        },
    ],
    examIncluded: m9.examIncluded,
    examLead: <>The ninth unit is not in the intermediate certificate exam list, according to the last official published list.</>,
};
