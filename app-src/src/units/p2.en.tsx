import React from 'react';
import { F, Lesson } from '../lesson';
import { p2Figures } from './p2-figures';
import { p2 } from './p2';

/* English version of physics unit 2. The Arabic original is p2.tsx; the French version is p2.fr.tsx. */

export const p2en: Lesson = {
    title: 'Alternating voltages',
    fact: 'Physics · Chapter 2 · Alternating voltages',
    intro:
        'This unit presents alternating voltage, period, frequency, peak value and effective value, and how to read an oscilloscope. It ends with five exercises checked instantly.',
    figures: p2Figures,
    explain: [
        'An alternating voltage is one whose direction and value change periodically over time; its source is an alternator, and the mains supply is one of them.',
        <>The period <F>T</F> is the duration of one complete cycle and is measured in seconds; the frequency <F>f</F> is the number of periods per second and is measured in hertz, with <F>f = 1/T</F>.</>,
        'The peak value is the largest value the voltage reaches in a period; the effective value is what a voltmeter reads, and it is smaller.',
        <>In Lebanon the mains frequency is <F>50 Hz</F>, so the period is <F>0.02 s</F>, the effective value is <F>220 V</F> and the peak value about <F>311 V</F>.</>,
        'On an oscilloscope, the peak value is read from the vertical deflection and the period from the horizontal deflection, each multiplied by the sensitivity that is set.',
    ],
    terms: [
        { name: 'Alternating voltage', def: 'A voltage whose direction and value change periodically over time.' },
        { name: 'The period', sym: 'T', def: 'The duration of one complete cycle of an alternating voltage, in seconds.' },
        { name: 'The frequency', sym: 'f', def: 'The number of complete periods per second, in hertz.' },
        { name: 'The hertz', sym: 'Hz', def: 'The unit of frequency: one period per second.' },
        { name: 'Peak value', sym: 'Umax', def: 'The largest value an alternating voltage reaches during a period.' },
        { name: 'Effective value', sym: 'Ueff', def: 'The value a voltmeter gives for an alternating voltage; it is smaller than the peak value.' },
        { name: 'The oscilloscope', def: 'An instrument that plots how a voltage changes with time on a graduated screen.' },
    ],
    mistake: {
        wrong: (
            <>
                Thinking the voltmeter gives the peak value, mixing up period and frequency so that you divide where you should multiply, or reading a deflection on the screen without multiplying it by the vertical sensitivity or the sweep speed.
            </>
        ),
        fix: (
            <>
                A voltmeter gives the effective value, not the peak value, which is <F>1.41</F> times larger. Remember <F>f = 1/T</F>, and that a screen reading is multiplied by the vertical sensitivity for voltage and by the sweep speed for time.
            </>
        ),
    },
    rules: [
        'An alternating voltage changes direction and value periodically; its source is an alternator, not a battery.',
        <>The period <F>T</F> is the duration of one complete cycle in seconds, and the frequency <F>f</F> is the number of periods per second in hertz.</>,
        <>The relation between period and frequency: <F>f = 1/T</F>, so <F>T = 1/f</F>.</>,
        <>In Lebanon the frequency is <F>50 Hz</F>, so the period is <F>T = 0.02 s</F>, and the effective voltage is <F>220 V</F>.</>,
        <>The peak value is larger than the effective value: <F>Umax = Ueff × √2 ≈ 1.41 × Ueff</F>, so <F>Ueff ≈ Umax / 1.41</F>.</>,
        <>On the oscilloscope: <F>Umax</F> is the vertical deflection multiplied by the vertical sensitivity, and <F>T</F> is the horizontal deflection multiplied by the sweep speed.</>,
    ],
    example: {
        prompt: (
            <>
                The mains voltage has an effective value of <F>220 V</F> and a frequency of <F>50 Hz</F>. What is its peak value? What is its period? Then a voltage is seen on the oscilloscope with a vertical deflection of <F>4</F> divisions at <F>2 V/div</F>, and a horizontal deflection of <F>4</F> divisions at <F>5 ms/div</F>. What is its peak value, its effective value and its frequency?
            </>
        ),
        steps: [
            <>Peak value: <F>Umax = 1.41 × 220 = 310.2 V</F>, about <F>311 V</F>.</>,
            <>Period: <F>T = 1/f = 1/50 = 0.02 s</F>, that is <F>20 ms</F>.</>,
            <>Check: <F>1/0.02 = 50 Hz</F>, the given frequency.</>,
            <>From the oscilloscope: <F>Umax = 4 × 2 = 8 V</F>.</>,
            <>Effective value: <F>Ueff = 8 / 1.41 ≈ 5.7 V</F>.</>,
            <>Period from the horizontal deflection: <F>T = 4 × 5 ms = 20 ms = 0.02 s</F>.</>,
            <>So the frequency is <F>f = 1/0.02 = 50 Hz</F>, the mains frequency.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>An alternating voltage has a period of <F>0.02 s</F>. What is its frequency in hertz?</>,
            hint: <>Use <F>f = 1/T</F>.</>,
            answer: (
                <>
                    <F>f = 1/0.02 = 50 Hz</F>
                </>
            ),
            accept: p2.exercises[0].accept,
            target: p2.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>An alternating voltage has a frequency of <F>50 Hz</F>. What is its period, in seconds?</>,
            hint: <><F>T = 1/f</F></>,
            answer: (
                <>
                    <F>T = 1/50 = 0.02 s</F>
                </>
            ),
            accept: p2.exercises[1].accept,
            target: p2.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>The effective value of the mains voltage is <F>220 V</F>. What is its peak value in volts, rounded to the volt?</>,
            hint: <>Multiply by <F>1.41</F>.</>,
            answer: (
                <>
                    <F>Umax = 1.41 × 220 = 310.2 V</F>, about <F>311 V</F>
                </>
            ),
            accept: p2.exercises[2].accept,
            target: p2.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>An alternating voltage has a peak value of <F>12 V</F>. What is its effective value in volts, to one decimal place?</>,
            hint: <>Divide by <F>1.41</F>.</>,
            answer: (
                <>
                    <F>Ueff = 12 / 1.41 ≈ 8.5 V</F>
                </>
            ),
            accept: p2.exercises[3].accept,
            target: p2.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>What is the unit of frequency?</>,
            hint: <>One period per second.</>,
            answer: <>The unit of frequency is the hertz, written <F>Hz</F>: one period per second.</>,
            accept: [...p2.exercises[4].accept, 'hertz', 'the hertz'],
        },
    ],
    examIncluded: p2.examIncluded,
    examLead: <>The second chapter is on the grade 9 examination list according to the last published official list.</>,
    caveat: <>The sections of this chapter are not yet set out in the document of the Educational Research and Development Centre, which lists chapter titles only, so they need a teacher’s review.</>,
};
