import React from 'react';
import { F, Lesson } from '../lesson';
import { p9Figures } from './p9-figures';
import { p9 } from './p9';

/* English version of physics unit 9. The Arabic original is p9.tsx; the French version is p9.fr.tsx. */

export const p9en: Lesson = {
    title: 'Archimedes’ upthrust',
    fact: 'Physics · Chapter 9 · Archimedes’ upthrust',
    intro:
        'This chapter presents Archimedes’ upthrust and the factors that set its size, apparent weight, and the conditions for floating and sinking. It ends with five exercises checked instantly.',
    figures: p9Figures,
    explain: [
        'A body placed in a liquid receives from it an upward vertical force called Archimedes’ upthrust: it is what makes the body seem lighter in water.',
        <>The size of that upthrust depends on the density of the liquid and the volume of the immersed part: <F>F = ρ × V × g</F>. It does not depend on the mass of the body or on its depth.</>,
        <>The volume of liquid displaced equals the volume of the immersed part of the body, and the upthrust acts at the centre of gravity of that volume.</>,
        <>The apparent weight in the liquid is the real weight minus the upthrust: <F>P′ = P − F</F>, which is why a body seems lighter once it is in the liquid.</>,
        'If the upthrust is larger than the weight the body floats; if the weight is larger it sinks, which comes down to comparing the density of the body with that of the liquid.',
    ],
    terms: [
        { name: 'Archimedes’ upthrust', sym: 'F', def: 'An upward vertical force exerted by a liquid on a body placed in it.' },
        { name: 'Immersed body', def: 'A body wholly or partly in the liquid; the volume of the part that has entered is the immersed volume.' },
        { name: 'Displaced volume', def: 'The volume of liquid pushed aside by the body, equal to the volume of the immersed part.' },
        { name: 'Density of the liquid', sym: 'ρ', def: <>The mass of a unit volume of the liquid, in kilograms per cubic metre <F>(kg/m³)</F>.</> },
        { name: 'Apparent weight', sym: 'P′', def: 'The weight measured in the liquid; it is smaller than the real weight by the upthrust.' },
        { name: 'Floating', def: 'A body staying at the surface of the liquid, or within it, without sinking, because the upthrust balances its weight.' },
        { name: 'Total immersion', def: 'The body wholly inside the liquid; the displaced volume is then as large as it can be.' },
    ],
    mistake: {
        wrong: (
            <>
                Thinking the upthrust depends on the depth of the body or on its mass, using the whole volume of the body when only part of it is immersed, or forgetting to subtract the upthrust when working out apparent weight.
            </>
        ),
        fix: (
            <>
                The upthrust is <F>F = ρ × V × g</F>, where <F>V</F> is the volume of the immersed part only, and it does not change with depth. The apparent weight is <F>P′ = P − F</F>: subtract the upthrust before reading the result.
            </>
        ),
    },
    rules: [
        'Archimedes’ upthrust is vertical and points upwards; it acts through the centre of gravity of the displaced liquid.',
        <>Its size is <F>F = ρ × V × g</F>, where <F>ρ</F> is the density of the liquid, <F>V</F> the volume of the immersed part and <F>g = 9.8 N/kg</F>.</>,
        <>The upthrust depends neither on the mass of the body nor on its depth, but on the immersed volume and the density of the liquid.</>,
        <>The apparent weight is the real weight minus the upthrust: <F>P′ = P − F</F>.</>,
        <>A body floats if its weight is smaller than the upthrust when fully immersed, that is if its density is smaller than the liquid’s.</>,
        <>A body sinks if its weight is larger than the upthrust, that is if its density is larger than the liquid’s.</>,
        'While floating, weight and upthrust balance: the immersed part is the one whose volume makes the upthrust equal to the weight.',
    ],
    example: {
        prompt: (
            <>
                A body of volume <F>0.002 m³</F> and weight <F>24 N</F> is fully immersed in water of density <F>1000 kg/m³</F>. Work out the upthrust and the apparent weight, then say whether the body floats or sinks.
            </>
        ),
        steps: [
            <>The data: <F>V = 0.002 m³</F>, <F>ρ = 1000 kg/m³</F>, <F>g = 9.8 N/kg</F> and the weight <F>P = 24 N</F>.</>,
            <>Work out the upthrust: <F>F = ρ × V × g = 1000 × 0.002 × 9.8</F>.</>,
            <>So <F>F = 19.6 N</F>, the upthrust the water exerts on the fully immersed body.</>,
            <>Apparent weight: <F>P′ = P − F = 24 − 19.6 = 4.4 N</F>.</>,
            'The apparent weight is positive: the body stays heavy in the water and does not rise by itself.',
            <>Since the weight <F>24 N</F> is larger than the upthrust <F>19.6 N</F>, the body sinks.</>,
            <>Check with the density of the body: <F>24 ÷ (0.002 × 9.8) ≈ 1224 kg/m³</F>, larger than the density of water <F>1000 kg/m³</F>, so it sinks.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>A body of volume <F>0.003 m³</F> is fully immersed in water <F>(ρ = 1000 kg/m³)</F>. What is the size of the upthrust, in newtons? (take <F>g = 9.8 N/kg</F>)</>,
            hint: <>Apply <F>F = ρ × V × g</F>.</>,
            answer: <><F>F = 1000 × 0.003 × 9.8 = 29.4 N</F></>,
            accept: p9.exercises[0].accept,
            target: p9.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>The same body weighs <F>20 N</F> and the upthrust is <F>29.4 N</F>. Does it float or sink?</>,
            hint: <>Compare the weight with the upthrust.</>,
            answer: <>The upthrust is larger than the weight, so the body rises and floats on the surface of the water.</>,
            accept: [...p9.exercises[1].accept, 'it floats', 'floats', 'float'],
        },
        {
            n: 3,
            prompt: <>A body weighs <F>12 N</F> and the upthrust on it is <F>4.5 N</F>. What is its apparent weight in the liquid, in newtons?</>,
            hint: <>Subtract the upthrust from the weight.</>,
            answer: <><F>P′ = 12 − 4.5 = 7.5 N</F></>,
            accept: p9.exercises[2].accept,
            target: p9.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>Does Archimedes’ upthrust depend on the depth of the body in the liquid or on the volume of its immersed part?</>,
            hint: <>The relation <F>F = ρ × V × g</F> contains no depth.</>,
            answer: <>It depends on the volume of the immersed part and on the density of the liquid, not on depth.</>,
            accept: [...p9.exercises[3].accept, 'the immersed volume', 'immersed volume', 'the immersed part', 'volume of the immersed part'],
        },
        {
            n: 5,
            prompt: <>A cube of volume <F>0.001 m³</F> is fully immersed in a liquid of density <F>800 kg/m³</F>. What is the upthrust, in newtons?</>,
            hint: <>Use the density of the liquid, not that of water.</>,
            answer: <><F>F = 800 × 0.001 × 9.8 = 7.84 N</F></>,
            accept: p9.exercises[4].accept,
            target: p9.exercises[4].target,
        },
    ],
    examIncluded: p9.examIncluded,
    examLead: <>The ninth chapter is not on the grade 9 examination list according to the last published official list.</>,
    caveat: <>The sections of this chapter are not yet set out in the document of the Educational Research and Development Centre, which lists chapter titles only, so they need a teacher’s review.</>,
};
