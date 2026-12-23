import React from 'react';
import { F, Lesson } from '../lesson';
import { p5Figures } from './p5-figures';
import { p5 } from './p5';

/* English version of physics unit 5. The Arabic original is p5.tsx; the French version is p5.fr.tsx. */

export const p5en: Lesson = {
    title: 'Electrical power and energy',
    fact: 'Physics · Chapter 5 · Electrical power and energy',
    intro:
        'This unit presents electrical power and its unit, electrical energy and the kilowatt-hour, how the cost of consumption is worked out, and how to choose a breaker. It ends with five exercises checked instantly.',
    figures: p5Figures,
    explain: [
        'Electrical power is what an appliance consumes every second, or what a generator produces; its unit is the watt (W).',
        <>It is worked out from voltage and current: <F>P = U × I</F>, so an appliance at <F>220 V</F> carrying <F>5 A</F> has a power of <F>1100 W</F>.</>,
        <>Energy is what the appliance consumes over a period of time: <F>E = P × t</F>, measured in joules, or in kilowatt-hours for household use.</>,
        'One kilowatt-hour equals 3.6 × 10⁶ joules: it is the unit the meter reads and the one the bill is worked out in.',
        'The cost of consumption is the energy in kilowatt-hours multiplied by the price of a kilowatt-hour; to choose a breaker, add the powers of the appliances and divide by 220.',
    ],
    terms: [
        { name: 'Electrical power', sym: 'P', def: 'The energy an appliance consumes each second, or a generator produces.' },
        { name: 'The watt', sym: 'W', def: 'The unit of power: one watt for one joule per second.' },
        { name: 'Electrical energy', sym: 'E', def: 'What an appliance consumes over a period of time; it equals power multiplied by time.' },
        { name: 'The joule', sym: 'J', def: 'The SI unit of energy.' },
        { name: 'The kilowatt-hour', sym: 'kWh', def: <>A practical unit of energy, equal to <F>3.6 × 10⁶ J</F>, which the meter measures.</> },
        { name: 'The electricity meter', def: 'The instrument that measures the energy used in a home in kilowatt-hours.' },
        { name: 'Rated power', def: 'The power printed on the appliance plate, the power it uses in normal operation.' },
    ],
    mistake: {
        wrong: (
            <>
                Confusing power and energy by treating the watt as a unit of energy, multiplying power by a time in minutes instead of hours for kilowatt-hours, or dividing by 1000 where you should divide by 3,600,000.
            </>
        ),
        fix: (
            <>
                Power <F>P = U × I</F> is in watts and is a consumption each second; energy is <F>E = P × t</F>. In kilowatt-hours, <F>P</F> is in kilowatts and <F>t</F> in hours; to convert to joules, multiply by <F>3.6 × 10⁶</F>.
            </>
        ),
    },
    rules: [
        <>Electrical power: <F>P = U × I</F>, and its unit is the watt <F>(W)</F>.</>,
        <>For an ohmic conductor: <F>P = R × I²</F> and <F>P = U²/R</F>, equivalent forms taken from Ohm’s law.</>,
        <>Energy: <F>E = P × t</F>, in joules when <F>P</F> is in watts and <F>t</F> in seconds.</>,
        <>One kilowatt-hour equals <F>3.6 × 10⁶ J</F>, and the meter measures energy used in that unit.</>,
        'Cost of consumption = energy in kilowatt-hours × price of a kilowatt-hour.',
        <>To choose a fuse or a breaker, work out the total current <F>I = P/U</F> after adding the powers of the appliances.</>,
    ],
    example: {
        prompt: (
            <>
                A water heater of power <F>2000 W</F> is connected to <F>220 V</F> and runs for <F>3</F> hours. What is the current? What energy does it use, in kilowatt-hours and in joules? And what does it cost if a kilowatt-hour is <F>0.1</F> currency unit?
            </>
        ),
        steps: [
            <>Current: <F>I = P/U = 2000/220 ≈ 9.1 A</F>.</>,
            <>Power in kilowatts: <F>2 kW</F>, and the time is <F>3 h</F>.</>,
            <>Energy: <F>E = 2 × 3 = 6 kWh</F>.</>,
            <>In joules: <F>6 × 3.6 × 10⁶ = 21.6 × 10⁶ J</F>.</>,
            <>Cost: <F>6 × 0.1 = 0.6</F> currency unit.</>,
            <>If the heater ran for only one hour: <F>E = 2 × 1 = 2 kWh</F>, and the cost <F>0.2</F>.</>,
            <>The breaker protecting it must carry at least <F>9.1 A</F>, so we choose a rating above that current.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>A lamp of power <F>100 W</F> is connected to <F>220 V</F>. What is the current, in amperes, to two decimal places?</>,
            hint: <><F>I = P/U</F></>,
            answer: (
                <>
                    <F>I = 100/220 ≈ 0.45 A</F>
                </>
            ),
            accept: p5.exercises[0].accept,
            target: p5.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>An appliance of power <F>500 W</F> runs for <F>4</F> hours. What energy does it use, in kilowatt-hours?</>,
            hint: <>Convert the power to kilowatts first, then multiply by the time.</>,
            answer: (
                <>
                    <F>P = 0.5 kW</F>, and <F>E = 0.5 × 4 = 2 kWh</F>
                </>
            ),
            accept: p5.exercises[1].accept,
            target: p5.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>An energy of <F>7200000 J</F>. How much is that in kilowatt-hours?</>,
            hint: <>Divide by <F>3.6 × 10⁶</F>.</>,
            answer: (
                <>
                    <F>7200000 / 3600000 = 2 kWh</F>
                </>
            ),
            accept: p5.exercises[2].accept,
            target: p5.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>An appliance runs at <F>220 V</F> with a current of <F>5 A</F>. What is its power, in watts?</>,
            hint: <><F>P = U × I</F></>,
            answer: (
                <>
                    <F>P = 220 × 5 = 1100 W</F>
                </>
            ),
            accept: p5.exercises[3].accept,
            target: p5.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>A home used <F>4 kWh</F> in one day, and a kilowatt-hour costs <F>0.15</F> currency unit. What is the cost of the energy that day?</>,
            hint: <>Multiply the energy by the price.</>,
            answer: (
                <>
                    <F>4 × 0.15 = 0.6</F> currency unit.
                </>
            ),
            accept: p5.exercises[4].accept,
            target: p5.exercises[4].target,
        },
    ],
    examIncluded: p5.examIncluded,
    examLead: <>The fifth chapter is on the grade 9 examination list according to the last published official list.</>,
    caveat: <>The sections of this chapter are not yet set out in the document of the Educational Research and Development Centre, which lists chapter titles only, so they need a teacher’s review.</>,
};
