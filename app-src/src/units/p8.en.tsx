import React from 'react';
import { F, Lesson } from '../lesson';
import { p8Figures } from './p8-figures';
import { p8 } from './p8';

/* English version of physics unit 8. The Arabic original is p8.tsx; the French version is p8.fr.tsx. */

export const p8en: Lesson = {
    title: 'Equilibrium of a body',
    fact: 'Physics · Chapter 8 · Equilibrium of a body',
    intro:
        'This unit presents the condition for a solid body to be in equilibrium, the resultant of two forces, the centre of gravity, and the equilibrium of a suspended body. It ends with five exercises checked instantly.',
    figures: p8Figures,
    explain: [
        'A solid body is in equilibrium when the resultant of the forces on it is zero: it then stays at rest or moves in a straight line at constant speed.',
        <>Two forces balance each other if they share the same line of action, have equal strength and point in opposite directions.</>,
        <>To find the resultant: if the two forces share a line of action and point opposite ways, subtract, <F>R = |F1 − F2|</F>, and the resultant points the way the larger force does; if they point the same way, add them.</>,
        <>The centre of gravity <F>G</F> is the point of application of weight; in a uniform body it is the centre of symmetry.</>,
        'A body hanging from a single point is in equilibrium when the vertical line through the suspension point passes through its centre of gravity, so the centre hangs below the point.',
    ],
    terms: [
        { name: 'Equilibrium', def: 'The state of a body that is at rest, or moving in a straight line at constant speed.' },
        { name: 'The resultant', def: 'The single force that replaces a set of forces in its effect on the body.' },
        { name: 'Two balancing forces', def: 'Two forces with the same line of action, equal strength and opposite directions.' },
        { name: 'The line of action', def: 'The line on which the point of application of the force lies.' },
        { name: 'The centre of gravity', sym: 'G', def: 'The point of application of weight; in a uniform body it is the centre of symmetry.' },
        { name: 'The reaction', def: 'The force a support exerts on the body; in equilibrium it opposes the weight.' },
        { name: 'Suspension', def: 'Hanging a body from one point; in equilibrium the vertical through that point passes through its centre of gravity.' },
    ],
    mistake: {
        wrong: (
            <>
                Adding the strengths of two opposite forces on the same line of action, thinking a body is in equilibrium as soon as two forces are opposite even when their strengths differ, or looking for the centre of gravity outside the body.
            </>
        ),
        fix: (
            <>
                Two opposite forces on the same line of action are subtracted: <F>R = |F1 − F2|</F>, and there is equilibrium only when the strengths are equal, because the resultant is then zero. The centre of gravity is the point of application of weight; in a uniform body it is the centre of symmetry.
            </>
        ),
    },
    rules: [
        'A solid body is in equilibrium when the resultant of the forces on it is zero.',
        'Two forces balance each other if they share a line of action, have equal strength and opposite directions.',
        <>Resultant of two forces on the same line of action pointing opposite ways: <F>R = |F1 − F2|</F>, pointing the way the larger one does.</>,
        <>Resultant of two forces on the same line of action pointing the same way: <F>R = F1 + F2</F>, in that direction.</>,
        'The centre of gravity is the point of application of weight; in a uniform body it is the centre of symmetry.',
        'A suspended body is in equilibrium when the vertical through the suspension point passes through its centre of gravity.',
    ],
    example: {
        prompt: (
            <>
                A body of weight <F>20 N</F> hangs from a thread and stays still. What is the tension in the thread? Then what is the resultant of two forces of <F>30 N</F> and <F>20 N</F> on the same line of action pointing opposite ways, and what would it be if they pointed the same way?
            </>
        ),
        steps: [
            'The body is at rest, so the resultant of the two forces on it is zero: the weight and the tension.',
            <>So the tension has the strength of the weight and the opposite direction: <F>T = 20 N</F>, upwards.</>,
            <>For two opposite forces on the same line of action: <F>R = 30 − 20 = 10 N</F>.</>,
            <>The resultant points the way the larger force does, that is the way the <F>30 N</F> force points.</>,
            <>If they pointed the same way: <F>R = 30 + 20 = 50 N</F>, in that direction.</>,
            <>Check: <F>30 − 20 = 10</F> and <F>30 + 20 = 50</F>, and both calculations agree.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Two forces of <F>30 N</F> and <F>20 N</F> share a line of action and point opposite ways. What is the strength of their resultant, in newtons?</>,
            hint: <>For two opposite forces, subtract.</>,
            answer: (
                <>
                    <F>R = 30 − 20 = 10 N</F>, pointing the way the <F>30 N</F> force points
                </>
            ),
            accept: p8.exercises[0].accept,
            target: p8.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>Two forces of <F>15 N</F> and <F>25 N</F> share a line of action and point the same way. What is the strength of their resultant, in newtons?</>,
            hint: <>For two forces pointing the same way, add.</>,
            answer: (
                <>
                    <F>R = 15 + 25 = 40 N</F>
                </>
            ),
            accept: p8.exercises[1].accept,
            target: p8.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>A body of weight <F>50 N</F> hangs from a thread and stays still. What is the tension in the thread, in newtons?</>,
            hint: <>In equilibrium, the two strengths are equal.</>,
            answer: (
                <>
                    The body is in equilibrium, so the tension equals the weight: <F>T = 50 N</F>
                </>
            ),
            accept: p8.exercises[2].accept,
            target: p8.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>What is the weight of a body of mass <F>3 kg</F>, in newtons, with <F>g = 9.8 N/kg</F>?</>,
            hint: <><F>P = m × g</F></>,
            answer: (
                <>
                    <F>P = 3 × 9.8 = 29.4 N</F>
                </>
            ),
            accept: p8.exercises[3].accept,
            target: p8.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>A body is under two forces of <F>30 N</F> and <F>20 N</F> on the same line of action pointing opposite ways. Is it in equilibrium?</>,
            hint: <>Equilibrium needs two equal strengths.</>,
            answer: (
                <>
                    <F>R = 30 − 20 = 10 N</F>, the resultant is not zero, so the body is not in equilibrium.
                </>
            ),
            accept: [...p8.exercises[4].accept, 'no', 'not in equilibrium'],
        },
    ],
    examIncluded: p8.examIncluded,
    examLead: <>The eighth chapter is on the grade 9 examination list according to the last published official list.</>,
    caveat: <>The sections of this chapter are not yet set out in the document of the Educational Research and Development Centre, which lists chapter titles only, so they need a teacher’s review.</>,
};
