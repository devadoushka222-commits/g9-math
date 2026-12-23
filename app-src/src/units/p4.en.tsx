import React from 'react';
import { F, Lesson } from '../lesson';
import { p4Figures } from './p4-figures';
import { p4 } from './p4';

/* English version of physics unit 4. The Arabic original is p4.tsx; the French version is p4.fr.tsx. */

export const p4en: Lesson = {
    title: 'Ohmic conductors',
    fact: 'Physics · Chapter 4 · Ohmic conductors',
    intro:
        'This unit presents Ohm’s law, resistance and its unit, the characteristic curve of an ohmic conductor, and how to work out the equivalent resistance in series and in parallel. It ends with five exercises checked instantly.',
    figures: p4Figures,
    explain: [
        <>An ohmic conductor is one whose resistance obeys Ohm’s law: it stays constant however the voltage across it changes.</>,
        <>Ohm’s law links voltage, current and resistance: <F>U = R × I</F>, which lets you work out any one of the three when you know the other two.</>,
        <>The characteristic of an ohmic conductor is a straight line through the origin, and its slope is the resistance; any curve in the graph means the conductor is not ohmic.</>,
        <>In series the resistances add; in parallel you add their reciprocals, and the equivalent resistance in parallel is smaller than the smallest resistance in the set.</>,
        'The resistance of a conductor depends on its length, its cross-section and its material: it rises with length and falls when the cross-section grows.',
    ],
    terms: [
        { name: 'Ohmic conductor', def: 'A conductor whose resistance obeys Ohm’s law, so it stays constant as the voltage changes.' },
        { name: 'Resistance', sym: 'R', def: 'The quantity that expresses how strongly a conductor opposes the flow of electric current.' },
        { name: 'The ohm', sym: 'Ω', def: 'The unit of resistance: one ohm for one volt per ampere.' },
        { name: 'Ohm’s law', def: 'The voltage across an ohmic conductor equals its resistance multiplied by the current through it.' },
        { name: 'The characteristic', def: 'The graph of voltage against current.' },
        { name: 'Equivalent resistance', def: 'The single resistance that can replace a set of conductors in the circuit.' },
        { name: 'Non-ohmic conductor', def: 'A conductor whose resistance does not obey Ohm’s law, such as a filament lamp whose resistance changes with temperature.' },
    ],
    mistake: {
        wrong: (
            <>
                Adding resistances in parallel the way they are added in series, thinking the equivalent resistance in parallel is larger than each resistance, or taking the slope from the current axis instead of the voltage axis.
            </>
        ),
        fix: (
            <>
                In series <F>R = R1 + R2</F>; in parallel <F>1/R = 1/R1 + 1/R2</F>, and the equivalent resistance in parallel is smaller than the smallest resistance. The slope of an ohmic characteristic is <F>R = U/I</F>, the rise on the voltage axis divided by the run on the current axis.
            </>
        ),
    },
    rules: [
        <>Ohm’s law: <F>U = R × I</F>, so <F>R = U/I</F> and <F>I = U/R</F>.</>,
        <>The unit of resistance is the ohm <F>(Ω)</F>, and <F>1 Ω = 1 V/A</F>.</>,
        <>The characteristic of an ohmic conductor is a straight line through the origin, and its slope is the resistance <F>R</F>.</>,
        'The resistance of a conductor rises with its length, falls as its cross-section grows, and depends on its material.',
        <>In series, the equivalent resistance is the sum of the resistances: <F>R = R1 + R2</F>.</>,
        <>In parallel: <F>1/R = 1/R1 + 1/R2</F>, and for two conductors <F>R = (R1 × R2)/(R1 + R2)</F>.</>,
    ],
    example: {
        prompt: (
            <>
                Two conductors have resistances <F>R1 = 6 Ω</F> and <F>R2 = 3 Ω</F>. What is their equivalent resistance in series, then in parallel? And if the series set is connected to a <F>9 V</F> source, what is the current and what is the voltage across each conductor?
            </>
        ),
        steps: [
            <>In series: <F>R = R1 + R2 = 6 + 3 = 9 Ω</F>.</>,
            <>In parallel: <F>1/R = 1/6 + 1/3 = 1/6 + 2/6 = 3/6</F>, so <F>R = 2 Ω</F>.</>,
            <>Check with the second formula: <F>(6 × 3)/(6 + 3) = 18/9 = 2 Ω</F>.</>,
            <>The series set across <F>9 V</F>: <F>I = U/R = 9/9 = 1 A</F>.</>,
            <>Voltage across the first conductor: <F>U1 = R1 × I = 6 × 1 = 6 V</F>.</>,
            <>Voltage across the second: <F>U2 = R2 × I = 3 × 1 = 3 V</F>.</>,
            <>Check: <F>6 + 3 = 9 V</F>, the source voltage.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>An ohmic conductor of resistance <F>4 Ω</F> has <F>12 V</F> across it. What is the current, in amperes?</>,
            hint: <><F>I = U/R</F></>,
            answer: (
                <>
                    <F>I = 12/4 = 3 A</F>
                </>
            ),
            accept: p4.exercises[0].accept,
            target: p4.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>A current of <F>0.5 A</F> flows through an ohmic conductor under <F>6 V</F>. What is its resistance, in ohms?</>,
            hint: <><F>R = U/I</F></>,
            answer: (
                <>
                    <F>R = 6/0.5 = 12 Ω</F>
                </>
            ),
            accept: p4.exercises[1].accept,
            target: p4.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>Two conductors of <F>4 Ω</F> and <F>6 Ω</F> are connected in series. What is the equivalent resistance, in ohms?</>,
            hint: <>In series the resistances are added.</>,
            answer: (
                <>
                    <F>R = 4 + 6 = 10 Ω</F>
                </>
            ),
            accept: p4.exercises[2].accept,
            target: p4.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>Two conductors of <F>6 Ω</F> and <F>3 Ω</F> are connected in parallel. What is the equivalent resistance, in ohms?</>,
            hint: <>Use <F>(R1 × R2)/(R1 + R2)</F>.</>,
            answer: (
                <>
                    <F>(6 × 3)/(6 + 3) = 18/9 = 2 Ω</F>
                </>
            ),
            accept: p4.exercises[3].accept,
            target: p4.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>An ohmic conductor of resistance <F>1100 Ω</F> is connected to <F>220 V</F>. What is the current, in amperes?</>,
            hint: <><F>I = U/R</F></>,
            answer: (
                <>
                    <F>I = 220/1100 = 0.2 A</F>
                </>
            ),
            accept: p4.exercises[4].accept,
            target: p4.exercises[4].target,
        },
    ],
    examIncluded: p4.examIncluded,
    examLead: <>The fourth chapter is on the grade 9 examination list according to the last published official list.</>,
    caveat: <>The sections of this chapter are not yet set out in the document of the Educational Research and Development Centre, which lists chapter titles only, so they need a teacher’s review.</>,
};
