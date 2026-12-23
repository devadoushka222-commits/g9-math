import React from 'react';
import { F, Lesson } from '../lesson';
import { p1Figures } from './p1-figures';
import { p1 } from './p1';

/* English version of physics unit 1. The Arabic original is p1.tsx; the French version is p1.fr.tsx.
   Exercises keep the Arabic accepted answers (accept, target) and add the English wording,
   so a student who switches language sees the same exercise with the same correct answer. */

export const p1en: Lesson = {
    title: 'Direct voltage',
    fact: 'Physics · Chapter 1 · Direct voltage',
    intro:
        'This unit presents direct voltage, its unit and the instrument that measures it, and how voltages add up in a series circuit and stay equal in a parallel one. It ends with five exercises checked instantly.',
    figures: p1Figures,
    explain: [
        <>Voltage is the quantity that characterises a source, or the electrical difference between the terminals of a component in a circuit; its symbol is <F>U</F>.</>,
        <>Its unit is the volt <F>(V)</F>, and it is measured with a voltmeter connected in parallel with the component whose voltage we want.</>,
        'Direct voltage keeps the same value and the same direction over time; its source is a battery or a direct-current generator, not the mains supply.',
        <>When components or sources are connected in series, the voltage across the whole set is the sum of the voltages: <F>U = U1 + U2</F></>,
        'When branches are connected in parallel, the voltage across each branch equals the voltage across the whole set.',
    ],
    terms: [
        { name: 'Voltage', sym: 'U', def: 'The quantity that characterises a source, or the electrical difference between the terminals of a component in a circuit.' },
        { name: 'The volt', sym: 'V', def: 'The unit of voltage.' },
        { name: 'The voltmeter', def: 'The instrument that measures voltage; it is connected in parallel with the component whose voltage is being measured.' },
        { name: 'Direct voltage', def: 'A voltage whose value and direction do not change over time; its source is a battery or a direct-current generator.' },
        { name: 'The source', def: 'The part that supplies the circuit with voltage; it has a positive terminal and a negative terminal.' },
        { name: 'The terminals', def: 'The two terminals of the source: positive and negative. The positive terminal of the voltmeter is connected to the positive terminal of the source.' },
        { name: 'Series connection', def: 'Joining components one after another, so that the same current flows through them.' },
    ],
    mistake: {
        wrong: (
            <>
                Connecting the voltmeter in series with the component, adding voltages in parallel the way they are added in series, or ignoring the terminals of the voltmeter.
            </>
        ),
        fix: (
            <>
                The voltmeter is always connected in parallel, its positive terminal towards the positive terminal. Voltages add only in series; in parallel the voltage is the same across every branch.
            </>
        ),
    },
    rules: [
        <>Voltage is written <F>U</F>, its unit is the volt <F>(V)</F>, and it is measured with a voltmeter.</>,
        'The voltmeter is connected in parallel with the component, never in series, otherwise the current in the circuit changes.',
        'Direct voltage keeps the same value and direction over time; unlike alternating voltage, it does not reverse.',
        <>If two sources are connected in series, the voltage across the whole set is the sum of their voltages: <F>U = U1 + U2</F></>,
        <>In a series circuit, the voltage across the whole set is the sum of the voltages across the components: <F>U = U1 + U2 + …</F></>,
        'In a parallel circuit, the voltage across each branch equals the voltage across the whole set.',
    ],
    example: {
        prompt: (
            <>
                A <F>9 V</F> battery is connected to two components in series, and the voltage across the first is <F>4 V</F>. What is the voltage across the second? And what is the voltage of two sets of two <F>1.5 V</F> batteries connected in series?
            </>
        ),
        steps: [
            <>The two components are in series with the battery, so the voltage across the set is the battery voltage: <F>U = 9 V</F>.</>,
            <>The addition rule: <F>U = U1 + U2</F>, that is <F>9 = 4 + U2</F>.</>,
            <>So <F>U2 = 5 V</F>.</>,
            <>Check: <F>4 + 5 = 9 V</F>, the battery voltage.</>,
            <>Two <F>1.5 V</F> sources in series: <F>1.5 + 1.5 = 3 V</F>.</>,
            <>If two branches are connected in parallel with this set, the voltage across each branch is <F>3 V</F>, because voltage is not shared in parallel.</>,
            <>To measure the battery voltage, place the voltmeter in parallel with it, its positive terminal towards the positive terminal.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Two <F>1.5 V</F> batteries are connected in series. What is the voltage across the set, in volts?</>,
            hint: <>In series, the voltages are added.</>,
            answer: (
                <>
                    <F>U = 1.5 + 1.5 = 3 V</F>
                </>
            ),
            accept: p1.exercises[0].accept,
            target: p1.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>A set has a voltage of <F>12 V</F> and contains two components in series; the voltage across the first is <F>5 V</F>. What is the voltage across the second, in volts?</>,
            hint: <>Use <F>U = U1 + U2</F>.</>,
            answer: (
                <>
                    <F>12 = 5 + U2</F>, so <F>U2 = 7 V</F>
                </>
            ),
            accept: p1.exercises[1].accept,
            target: p1.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>What is the unit of voltage?</>,
            hint: <>The unit is named after the scientist Volta.</>,
            answer: <>The unit of voltage is the volt, written <F>V</F>.</>,
            accept: [...p1.exercises[2].accept, 'the volt', 'a volt'],
        },
        {
            n: 4,
            prompt: <>How is the voltmeter connected in a circuit to measure the voltage across a component: in series or in parallel?</>,
            hint: <>If all the current passed through the voltmeter, the circuit would change.</>,
            answer: <>The voltmeter is connected in parallel with the component, its positive terminal towards the positive terminal of the source.</>,
            accept: [...p1.exercises[3].accept, 'parallel', 'in parallel', 'the parallel', 'parallel connection'],
        },
        {
            n: 5,
            prompt: <>Three <F>1.5 V</F> batteries are connected in series. What is the total voltage, in volts?</>,
            hint: <>Add the three voltages.</>,
            answer: (
                <>
                    <F>1.5 + 1.5 + 1.5 = 4.5 V</F>
                </>
            ),
            accept: p1.exercises[4].accept,
            target: p1.exercises[4].target,
        },
    ],
    examIncluded: p1.examIncluded,
    examLead: <>The first chapter is on the grade 9 examination list according to the last published official list.</>,
    caveat: <>The sections of this chapter are not yet set out in the document of the Educational Research and Development Centre, which lists chapter titles only, so they need a teacher’s review.</>,
};
