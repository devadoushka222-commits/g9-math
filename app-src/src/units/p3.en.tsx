import React from 'react';
import { F, Lesson } from '../lesson';
import { p3Figures } from './p3-figures';
import { p3 } from './p3';

/* English version of physics unit 3. The Arabic original is p3.tsx; the French version is p3.fr.tsx. */

export const p3en: Lesson = {
    title: 'The mains voltage',
    fact: 'Physics · Chapter 3 · The mains voltage',
    intro:
        'This unit presents the mains voltage in Lebanon, the three wires of a socket, and the job of the circuit breaker, the fuse and the earth wire in protection. It ends with five exercises checked instantly.',
    figures: p3Figures,
    explain: [
        'Electricity reaches homes through the mains as an alternating voltage, with an effective value of <F>220 V</F> and a frequency of <F>50 Hz</F> in Lebanon.',
        <>A socket has three wires: the live wire that carries the voltage, the neutral that returns the current, and the earth wire that protects.</>,
        <>Each wire has a standard colour, and telling them apart is essential before any work on the circuit.</>,
        <>The residual-current breaker protects the person, because it cuts the current when there is a leak between the live wire and earth; the fuse protects appliances when the current goes above a set value.</>,
        'If a person touches the metal casing of an appliance that a fault has put under voltage, the earth wire is what carries the leaking current to earth and cuts the circuit.',
    ],
    terms: [
        { name: 'The mains supply', def: 'The network that carries electricity to homes; its voltage is alternating.' },
        { name: 'The live wire', def: 'The wire that carries the voltage in a socket.' },
        { name: 'The neutral', def: 'The return wire of a socket; its voltage is zero relative to earth.' },
        { name: 'The earth wire', def: 'The wire that connects the metal casing of appliances to earth and protects the person from electric shock.' },
        { name: 'The residual-current breaker', def: 'A breaker that cuts the current when electricity leaks between the live wire and earth.' },
        { name: 'The fuse', def: 'A thin wire that melts and cuts the current when the current goes above a set value.' },
        { name: 'The socket', def: 'An outlet with three wires: live, neutral and earth.' },
    ],
    mistake: {
        wrong: (
            <>
                Thinking the neutral is the earth wire, that a fuse replaces the residual-current breaker, or touching the metal casing of an appliance before checking the earth wire.
            </>
        ),
        fix: (
            <>
                The neutral is a return wire whose voltage is zero relative to earth, while no current flows in the earth wire in normal use. The fuse protects against too much current and the residual-current breaker against a leak; one does not replace the other.
            </>
        ),
    },
    rules: [
        <>The mains voltage in Lebanon is alternating, with an effective value of <F>220 V</F> and a frequency of <F>50 Hz</F>.</>,
        'A socket has three wires: live, neutral and earth, each with a standard colour.',
        'No current flows in the earth wire in normal use, but it carries a leaking current to earth when a fault occurs.',
        'The residual-current breaker cuts the current on a leak, and the fuse cuts it when the current is too large: their jobs are different.',
        'The metal casing of an appliance in contact with the live wire becomes live, and touching it causes an electric shock.',
        'Cut the current at the breaker before any work on the circuit, and never touch bare wires.',
    ],
    example: {
        prompt: (
            <>
                A lamp of resistance <F>1100 Ω</F> is connected between the live wire and the neutral, and the mains voltage is <F>220 V</F>. What current flows through it? What is its power? Then what happens to the metal casing of an appliance that touches the live wire if the earth wire is cut?
            </>
        ),
        steps: [
            <>The voltage between live and neutral is the mains voltage: <F>U = 220 V</F>, and the resistance is <F>R = 1100 Ω</F>.</>,
            <>Current: <F>I = U/R = 220/1100 = 0.2 A</F>.</>,
            <>Power of the lamp: <F>P = U × I = 220 × 0.2 = 44 W</F>.</>,
            'If the earth wire were sound, the leaking current would flow from the casing to earth and the residual-current breaker would cut the circuit.',
            <>If the earth wire is cut, the casing stays at <F>220 V</F> and nothing cuts the circuit.</>,
            'Touching the casing then gives the person an electric shock, so the earth wire is repaired before the appliance is used.',
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>What is the effective value of the mains voltage in Lebanon, in volts?</>,
            hint: <>It is the voltage printed on household appliances.</>,
            answer: <>The effective value is <F>220 V</F>, and the frequency is <F>50 Hz</F>.</>,
            accept: p3.exercises[0].accept,
            target: p3.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>What is the frequency of the mains voltage in Lebanon, in hertz?</>,
            hint: <>The period is <F>0.02 s</F>.</>,
            answer: (
                <>
                    The frequency is <F>50 Hz</F>, because <F>f = 1/0.02 = 50 Hz</F>.
                </>
            ),
            accept: p3.exercises[1].accept,
            target: p3.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>A lamp of resistance <F>1100 Ω</F> is connected to <F>220 V</F>. What current flows through it, in amperes?</>,
            hint: <>Use Ohm’s law <F>I = U/R</F>.</>,
            answer: (
                <>
                    <F>I = 220/1100 = 0.2 A</F>
                </>
            ),
            accept: p3.exercises[2].accept,
            target: p3.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>Which wire of the socket protects a person from electric shock when a metal appliance develops a fault?</>,
            hint: <>It is yellow and green, and no current flows in it in normal use.</>,
            answer: <>The earth wire: it connects the casing to earth, the leaking current flows away to earth and the breaker cuts the circuit.</>,
            accept: [...p3.exercises[3].accept, 'earth', 'the earth', 'earth wire', 'the earth wire', 'ground', 'ground wire'],
        },
        {
            n: 5,
            prompt: <>An appliance of power <F>2200 W</F> is connected to <F>220 V</F>. What is the current, in amperes?</>,
            hint: <><F>I = P/U</F></>,
            answer: (
                <>
                    <F>I = 2200/220 = 10 A</F>
                </>
            ),
            accept: p3.exercises[4].accept,
            target: p3.exercises[4].target,
        },
    ],
    examIncluded: p3.examIncluded,
    examLead: <>The third chapter is on the grade 9 examination list according to the last published official list.</>,
    caveat: <>The sections of this chapter are not yet set out in the document of the Educational Research and Development Centre, which lists chapter titles only, so they need a teacher’s review.</>,
};
