import React from 'react';
import { F, Lesson } from '../lesson';
import { c6Figures } from './c6-figures';
import { c6 } from './c6';

/* English version of chemistry unit 6. The Arabic original is c6.tsx; the French version is c6.fr.tsx. */

export const c6en: Lesson = {
    title: 'Chemistry and the environment: the effects of pollution',
    fact: 'Chemistry · Unit 6 · Effects of pollution',
    intro:
        'This unit presents the kinds of pollution and the main pollutants, acid rain, the greenhouse effect and the ozone layer, and ways to reduce pollution. It ends with five exercises checked instantly.',
    figures: c6Figures,
    explain: [
        'Pollution is the release into the natural environment of materials or energy that upset its balance and harm living things; it can be natural or come from human activity.',
        <>The main air pollutants come from burning fossil fuels: <F>CO2</F>, <F>CO</F>, sulphur oxides <F>SO2</F>, nitrogen oxides <F>NOx</F> and particles.</>,
        <><F>SO2</F> and <F>NOx</F> combine with water vapour to form acids, so the rain falls acid and damages plants, lakes and buildings.</>,
        <>Greenhouse gases such as <F>CO2</F> and methane strengthen the greenhouse effect, and manufactured gases such as CFCs damage the ozone layer.</>,
        'Cutting pollution starts at the source: using less energy, public transport, renewable energy, then sorting and recycling waste.',
    ],
    terms: [
        { name: 'Pollution', def: 'The release into the natural environment of materials or energy that upset its balance and harm living things.' },
        { name: 'Pollutant', def: 'The material or agent that causes pollution: a gas, a liquid, a particle or noise.' },
        { name: 'Acid rain', def: 'Rain that has turned acid because acid gases dissolved in the water of the atmosphere.' },
        { name: 'Greenhouse gases', def: 'Gases that trap part of the Earth’s heat, mainly carbon dioxide and methane.' },
        { name: 'The greenhouse effect', def: 'The rise in the Earth’s average temperature caused by the build-up of greenhouse gases.' },
        { name: 'The ozone layer', def: 'A layer of the upper atmosphere that shields living things from ultraviolet rays.' },
        { name: 'Recycling', def: 'Using waste again as a raw material to make new products.' },
        { name: 'Fossil fuel', def: 'Coal, oil and natural gas; burning them is a major source of pollutants and carbon dioxide.' },
    ],
    mistake: {
        wrong: (
            <>
                Confusing the greenhouse effect with the ozone layer by thinking <F>CO2</F> destroys ozone, or thinking acid rain is ordinary rain with no harm.
            </>
        ),
        fix: (
            <>
                The greenhouse effect comes from greenhouse gases such as <F>CO2</F>, while damage to the ozone layer comes from manufactured gases such as CFCs. Acid rain is water in which acids formed from <F>SO2</F> and <F>NOx</F> have dissolved.
            </>
        ),
    },
    rules: [
        'Pollution takes several forms: air, water and soil, and it can be natural or caused by human activity.',
        <>Burning fossil fuels gives <F>CO2</F>, <F>CO</F>, sulphur oxides <F>SO2</F>, nitrogen oxides <F>NOx</F> and particles.</>,
        <><F>SO2</F> and <F>NOx</F> combine with water vapour in the air to form acids: the rain falls acid and damages plants, lakes and buildings.</>,
        <>Rising <F>CO2</F> strengthens the greenhouse effect: the Earth’s average temperature rises and climates change.</>,
        'Some manufactured gases, such as CFCs, damage the ozone layer, and more ultraviolet light then reaches the ground.',
        <>Carbon monoxide <F>CO</F> is toxic; it comes from incomplete combustion when oxygen is short.</>,
        'Cutting pollution starts at the source: saving energy, public transport, renewable energy, then sorting and recycling waste.',
    ],
    example: {
        prompt: (
            <>
                A factory burns a fuel that contains sulphur. Explain how acid rain forms from <F>SO2</F>, what it does to the environment, and how it can be limited.
            </>
        ),
        steps: [
            <>Burning releases the sulphur as sulphur dioxide: <F>S + O2 → SO2</F>.</>,
            <>In the air, <F>SO2</F> is oxidised to <F>SO3</F>: <F>2 SO2 + O2 → 2 SO3</F>.</>,
            <>The <F>SO3</F> combines with water vapour and gives sulphuric acid: <F>SO3 + H2O → H2SO4</F>.</>,
            <>Likewise <F>CO2</F> gives carbonic acid with water: <F>CO2 + H2O → H2CO3</F>, a weaker acid.</>,
            'This water falls acid, acidifies soil and lakes, damages roots and fish, and attacks stone and iron.',
            'The effect moves from one place to another: the air pollutant arrives with the rain in the water, then in the soil.',
            'To limit it: remove sulphur from the fuel, fit filters in factories and replace fossil fuels with cleaner energy.',
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Which gas from burning fossil fuels matters most for the greenhouse effect?</>,
            hint: <>It is the same gas that respiration and complete combustion produce.</>,
            answer: <>Carbon dioxide <F>CO2</F>, a greenhouse gas that builds up in the air.</>,
            accept: [...c6.exercises[0].accept, 'carbon dioxide'],
        },
        {
            n: 2,
            prompt: <>Which two gases are mainly responsible for acid rain?</>,
            hint: <>One comes from sulphur and the other from nitrogen.</>,
            answer: <>Sulphur dioxide <F>SO2</F> and nitrogen oxides <F>NOx</F>.</>,
            accept: [...c6.exercises[1].accept, 'sulphur dioxide and nitrogen oxides', 'so2 and nox'],
        },
        {
            n: 3,
            prompt: <>Which toxic gas forms in incomplete combustion?</>,
            hint: <>Its formula is <F>CO</F>, with a single carbon atom.</>,
            answer: <>Carbon monoxide <F>CO</F>, toxic because it takes the place of oxygen in the blood.</>,
            accept: [...c6.exercises[2].accept, 'carbon monoxide'],
        },
        {
            n: 4,
            prompt: <>What does the ozone layer shield living things from?</>,
            hint: <>These are harmful rays coming from the Sun.</>,
            answer: <>It shields them from the ultraviolet rays coming from the Sun.</>,
            accept: [...c6.exercises[3].accept, 'ultraviolet', 'ultraviolet rays', 'uv', 'uv rays'],
        },
        {
            n: 5,
            prompt: <>Which practice reduces pollution: burning waste in the open air or sorting waste and recycling it?</>,
            hint: <>Burning in the open air releases toxic gases.</>,
            answer: <>Sorting waste and recycling it, because that reduces both the waste and the raw materials used.</>,
            accept: [...c6.exercises[4].accept, 'sorting and recycling', 'recycling', 'sort and recycle'],
        },
    ],
    examIncluded: c6.examIncluded,
    examLead: <>The sixth unit is not on the grade 9 examination list according to the last published official list.</>,
    caveat: <>The sections of this unit come from the chemistry document, with the suspended parts it names left out.</>,
};
