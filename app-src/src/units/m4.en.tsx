import React from 'react';
import { F, Lesson } from '../lesson';
import { m4Figures } from './m4-figures';
import { m4 } from './m4';

/* English version of unit 4. Arabic original: m4.tsx. French version: m4.fr.tsx.
   Accepted answers come from the Arabic exercise so the three languages agree. */

export const m4en: Lesson = {
    title: 'Proportionality and coordinates',
    fact: 'Mathematics · Unit 4 · Proportionality and coordinates',
    intro:
        'This unit covers proportion in a table, the algebraic relation that writes it, and its graph in a coordinate system. It ends with five exercises checked instantly.',
    figures: m4Figures,
    explain: [
        'Two quantities are in proportion when they change by the same factor: if one doubles, the other doubles; if one is halved, the other is halved.',
        'We check a table by dividing each number in the second row by the number above it: if every quotient gives the same number, the table is a proportion table.',
        'That constant quotient is the constant of proportionality k, and the relation is written y = kx.',
        'In a coordinate system the graph of y = kx is a straight line through the origin O; if k is positive the line rises, if k is negative it falls.',
        'To test a point, put its coordinates into the relation: if the equality holds the point is on the line, otherwise it is not.',
    ],
    terms: [
        { name: 'Proportionality', def: 'A relation between two quantities: when one is multiplied by a number, the other is multiplied by the same number.' },
        { name: 'Constant of proportionality', sym: 'k', def: <>The quotient of one value by the matching value: <F>k = y/x</F>, with <F>x ≠ 0</F>.</> },
        { name: 'Proportion table', def: 'A two-row table where the quotient of each number in the second row by the number above it is constant.' },
        { name: 'Coordinate system', def: <>Two perpendicular axes meeting at the origin <F>O</F>: the x-axis (horizontal) and the y-axis (vertical).</> },
        { name: 'Coordinates of a point', def: <>The pair <F>(x ; y)</F> that fixes the position of the point: <F>x</F> on the x-axis and <F>y</F> on the y-axis.</> },
        { name: 'The relation y = kx', def: 'The algebraic form of a proportional relationship, where k is the constant of proportionality, a number that is not zero.' },
    ],
    mistake: {
        wrong: (
            <>
                Dividing the wrong way round and working out <F>x/y</F> instead of <F>y/x</F>, or taking any straight line as the graph of a
                proportion even when it does not pass through the origin.
            </>
        ),
        fix: (
            <>
                Always work out the quotient <F>y/x</F>, and remember that <F>k</F> is a constant number that is not zero and may be negative. The
                graph of a proportional relationship is a line through the origin <F>O</F>; if the line does not pass through <F>O</F>, the relationship is not proportional.
            </>
        ),
    },
    rules: [
        <>A table is a proportion table if all the quotients <F>y/x</F> are equal to the same number <F>k</F>.</>,
        <>The relation <F>y = kx</F> with <F>k ≠ 0</F> expresses the proportional relationship. It gives <F>y</F> when <F>x</F> is known, and <F>x = y/k</F> when <F>y</F> is known.</>,
        <>The graph of the relation <F>y = kx</F> is a straight line through the origin of the coordinate system.</>,
        <>If <F>k &gt; 0</F> the line rises and <F>y</F> increases with <span className="app-end"><F>x</F>.</span> If <F>k &lt; 0</F> the line falls and <F>y</F> decreases with <F>x</F>.</>,
        <>The point <F>(x ; y)</F> lies on the line if the equality <F>y = kx</F> holds, and it does not lie on it if the equality fails.</>,
        <>To draw the line it is enough to have the origin <F>O</F> and a second point that satisfies the relation.</>,
    ],
    example: {
        prompt: (
            <>
                The price of petrol is proportional to the number of litres: <F>4</F> litres cost <F>8</F> dollars. What is the constant of proportionality? Complete the table for <F>6</F> and <F>10</F> litres, write the relation, then check whether the point <F>(7 ; 15)</F> lies on the line.
            </>
        ),
        steps: [
            <>We work out the quotient: <F>8/4 = 2</F>, so the constant of proportionality is <F>k = 2</F>, the price of one litre in dollars.</>,
            <>We complete the table by multiplying by <F>2</F>: <F>6</F> litres cost <F>12</F> dollars and <F>10</F> litres cost <F>20</F> dollars.</>,
            <>The algebraic relation is <F>y = 2x</F>, where <F>x</F> is the number of litres and <F>y</F> the price in dollars.</>,
            <>The graph is a straight line through the origin <F>O(0 ; 0)</F> and through the point <F>(5 ; 10)</F>; it rises because <F>k = 2 &gt; 0</F>.</>,
            <>We test the point <F>(7 ; 15)</F>: <F>2 × 7 = 14</F>, and <F>14 ≠ 15</F>, so the point is not on the line. The point <F>(7 ; 14)</F> is on it.</>,
            <>The other way round: someone who paid <F>30</F> dollars took <F>x = 30/2 = 15</F> litres.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>The price of <F>5</F> books is proportional to their number, and the price is <F>15</F> dollars. What is the constant of proportionality, that is the price of one book?</>,
            hint: <>The coefficient is the price divided by the number: <F>15/5</F>.</>,
            answer: <><F>k = 15/5 = 3</F>, so one book costs <F>3</F> dollars.</>,
            accept: m4.exercises[0].accept,
            target: m4.exercises[0].target,
        },
        {
            n: 2,
            prompt: (
                <>
                    In a proportion table: <F>x = 2</F> matches <span className="app-end"><F>y = 7</F>.</span> What is the value of <F>y</F> when <F>x = 8</F>?
                </>
            ),
            hint: <>Find <F>k = 7/2 = 3.5</F>, then multiply <F>8</F> by it.</>,
            answer: <><F>k = 7/2 = 3.5</F>, and <F>y = 3.5 × 8 = 28</F>.</>,
            accept: m4.exercises[1].accept,
            target: m4.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>The line <F>y = kx</F> passes through the point <span className="app-end"><F>(6 ; 15)</F>.</span> What is the constant of proportionality?</>,
            hint: <>Put the coordinates of the point into the relation, then divide by <F>6</F>.</>,
            answer: <><F>15 = k × 6</F>, so the coefficient is <F>k = 15/6 = 2.5</F>.</>,
            accept: m4.exercises[2].accept,
            target: m4.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>A car drives at constant speed and covers <F>240</F> kilometres in <F>3</F> hours. How many kilometres does it cover in <F>5</F> hours at the same speed?</>,
            hint: <>The distance is proportional to the time. First find the distance covered in one hour.</>,
            answer: <>In one hour it covers <F>240/3 = 80</F> kilometres. In <F>5</F> hours: <F>80 × 5 = 400</F> kilometres.</>,
            accept: m4.exercises[3].accept,
            target: m4.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>From the relation <F>y = −3x</F>, what is the value of <F>y</F> when <F>x = 4</F>?</>,
            hint: <>Put <F>x = 4</F> in and watch the negative sign.</>,
            answer: <><span className="app-end"><F>y = −3 × 4 = −12</F>.</span> The line falls because <F>k = −3 &lt; 0</F>.</>,
            accept: m4.exercises[4].accept,
            target: m4.exercises[4].target,
        },
    ],
    examIncluded: m4.examIncluded,
    examLead: <>The fourth unit is on the Grade 9 exam list according to the last published official list.</>,
};
