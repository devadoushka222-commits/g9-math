import React from 'react';
import { F, Lesson } from '../lesson';
import { p10Figures } from './p10-figures';
import { p10 } from './p10';

/* English version of physics unit 10. The Arabic original is p10.tsx; the French version is p10.fr.tsx. */

export const p10en: Lesson = {
    title: 'Pressure in liquids',
    fact: 'Physics · Chapter 10 · Pressure in liquids',
    intro:
        'This chapter presents pressure and its unit, the pressure inside a liquid and how it grows with depth, communicating vessels and Pascal’s principle. It ends with five exercises checked instantly.',
    figures: p10Figures,
    explain: [
        'Pressure is the force pressing perpendicularly on unit area; its unit is the pascal: one newton per square metre.',
        <>It is worked out as <F>P = F ÷ S</F>: the same force on a smaller area gives a larger pressure.</>,
        <>Inside a liquid at rest, pressure increases with depth and is worked out as <F>P = ρ × g × h</F>; it depends neither on the shape of the container nor on the amount of liquid.</>,
        'The surface of a liquid at rest is horizontal, and in communicating vessels it settles at the same horizontal level in every vessel, whatever their shapes.',
        <>By Pascal’s principle, a pressure applied to an enclosed liquid is transmitted undiminished to every point of it: that is the basis of the hydraulic press.</>,
    ],
    terms: [
        { name: 'Pressure', sym: 'P', def: <>The force pressing perpendicularly on unit area: <F>P = F ÷ S</F>.</> },
        { name: 'The pascal', sym: 'Pa', def: <>The unit of pressure, with <F>1 Pa = 1 N/m²</F>; the kilopascal and the bar are also used.</> },
        { name: 'The pressing force', sym: 'F', def: 'A force perpendicular to a surface, spread over its area.' },
        { name: 'The pressed area', sym: 'S', def: 'The area of the surface over which the pressing force is spread, in square metres.' },
        { name: 'Pressure of the liquid', def: 'Pressure caused by the weight of liquid above the point; it grows with depth.' },
        { name: 'Communicating vessels', def: 'Containers of different shapes joined by a liquid, whose surface settles at the same horizontal level.' },
        { name: 'Pascal’s principle', def: 'A pressure applied to an enclosed liquid is transmitted undiminished to every point of the liquid.' },
    ],
    mistake: {
        wrong: (
            <>
                Dividing the area by the force instead of the force by the area, thinking the pressure in a liquid depends on the amount of liquid or on the shape of the container, or confusing relative pressure with total pressure.
            </>
        ),
        fix: (
            <>
                Pressure is <F>P = F ÷ S</F> in pascals, and inside a liquid <F>P = ρ × g × h</F> depends on depth and density, not on the shape of the container. Total pressure is atmospheric pressure plus the relative pressure <F>ρ × g × h</F>.
            </>
        ),
    },
    rules: [
        <>Pressure is the pressing force divided by the area: <F>P = F ÷ S</F>, in pascals.</>,
        'For the same force, a larger area gives a smaller pressure, and a smaller area gives a larger pressure.',
        <>In a liquid at rest, the relative pressure at depth <F>h</F> is <F>P = ρ × g × h</F>.</>,
        'The pressure in a liquid depends neither on the shape of the container nor on the amount of liquid, but on the depth and the density of the liquid.',
        'The surface of a liquid at rest is horizontal, and in communicating vessels it settles at the same horizontal level in every vessel.',
        'By Pascal’s principle, an increase in pressure at one point of an enclosed liquid is transmitted undiminished to every point: that is the basis of the hydraulic press.',
        <>The total pressure at depth <F>h</F> is atmospheric pressure plus <F>ρ × g × h</F>.</>,
    ],
    example: {
        prompt: (
            <>
                A water tank is <F>3 m</F> deep and the density of water is <F>1000 kg/m³</F>. Work out the relative pressure at the bottom of the tank, then the pressing force on a plate of area <F>0.02 m²</F> lying at the bottom. (take <F>g = 9.8 N/kg</F>)
            </>
        ),
        steps: [
            <>The data: <F>h = 3 m</F>, <F>ρ = 1000 kg/m³</F>, <F>g = 9.8 N/kg</F> and <F>S = 0.02 m²</F>.</>,
            <>Relative pressure: <F>P = ρ × g × h = 1000 × 9.8 × 3</F>.</>,
            <>So <F>P = 29400 Pa</F>, about <F>29.4 kPa</F>.</>,
            <>Pressing force: from <F>P = F ÷ S</F> we get <F>F = P × S</F>.</>,
            <>So <F>F = 29400 × 0.02 = 588 N</F>, a large force on a small plate.</>,
            <>The total pressure at the bottom is atmospheric pressure plus the relative pressure, about <F>130 kPa</F>.</>,
            <>At a depth of <F>6 m</F> the relative pressure would double, because it is proportional to depth.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>A pressing force of <F>60 N</F> acts on an area of <F>0.03 m²</F>. What is the pressure, in pascals?</>,
            hint: <>Divide the force by the area.</>,
            answer: <><F>P = 60 ÷ 0.03 = 2000 Pa</F></>,
            accept: p10.exercises[0].accept,
            target: p10.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>Water at a depth of <F>2 m</F> <F>(ρ = 1000 kg/m³)</F>. What is the relative pressure at that depth, in pascals? (take <F>g = 9.8 N/kg</F>)</>,
            hint: <>Use <F>P = ρ × g × h</F>.</>,
            answer: <><F>P = 1000 × 9.8 × 2 = 19600 Pa</F></>,
            accept: p10.exercises[1].accept,
            target: p10.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>If the area doubles and the pressing force stays the same, what happens to the pressure?</>,
            hint: <>Pressure is inversely proportional to area.</>,
            answer: <>The pressure halves, because the area doubled and the force did not change.</>,
            accept: [...p10.exercises[2].accept, 'it halves', 'halves', 'it is halved', 'half'],
        },
        {
            n: 4,
            prompt: <>In communicating vessels holding a liquid at rest, how does the liquid surface sit in all the vessels?</>,
            hint: <>The free surface of a liquid at rest is horizontal.</>,
            answer: <>At the same horizontal level, whatever the shapes of the vessels.</>,
            accept: [...p10.exercises[3].accept, 'same level', 'at the same level', 'same horizontal level', 'horizontal'],
        },
        {
            n: 5,
            prompt: <>A pressing force of <F>200 N</F> on an area of <F>0.5 m²</F>. What is the pressure, in pascals?</>,
            hint: <>Divide the force by the area.</>,
            answer: <><F>P = 200 ÷ 0.5 = 400 Pa</F></>,
            accept: p10.exercises[4].accept,
            target: p10.exercises[4].target,
        },
    ],
    examIncluded: p10.examIncluded,
    examLead: <>The tenth chapter is not on the grade 9 examination list according to the last published official list.</>,
    caveat: <>The sections of this chapter are not yet set out in the document of the Educational Research and Development Centre, which lists chapter titles only, so they need a teacher’s review.</>,
};
