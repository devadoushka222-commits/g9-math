import React from 'react';
import { F, Lesson } from '../lesson';
import { p7Figures } from './p7-figures';
import { p7 } from './p7';

/* English version of physics unit 7. The Arabic original is p7.tsx; the French version is p7.fr.tsx. */

export const p7en: Lesson = {
    title: 'Mechanical actions',
    fact: 'Physics · Chapter 7 · Mechanical actions',
    intro:
        'This unit presents the mechanical action, the force vector and its elements, how the strength of a force is measured, and weight as an action at a distance. It ends with five exercises checked instantly.',
    figures: p7Figures,
    explain: [
        'A mechanical action is an effect one body has on another; it may be by contact, like pushing, pulling or rubbing, or at a distance, like weight or the pull of a magnet.',
        <>We model that action with a force vector defined by four elements: the point of application, the line of action, the direction and the strength.</>,
        <>The strength of a force is measured with a dynamometer, which is a graduated spring, and its unit is the newton <F>(N)</F>.</>,
        <>Weight is an action at a distance exerted by the Earth on a body, calculated as <F>P = m × g</F> with <F>g ≈ 9.8 N/kg</F>; its direction is always downwards.</>,
        'The point of application of weight is the centre of gravity of the body; if the body is at rest or moving in a straight line at constant speed, the forces on it balance.',
    ],
    terms: [
        { name: 'Mechanical action', def: 'An effect one body has on another, modelled by a force vector.' },
        { name: 'Force', sym: 'F', def: 'The vector model of a mechanical action.' },
        { name: 'Force vector', def: 'An arrow that represents a force, defined by four elements: point of application, line of action, direction and strength.' },
        { name: 'Point of application', def: 'The point at which the force acts on the body.' },
        { name: 'Strength of a force', def: 'The size of the force, measured in newtons.' },
        { name: 'The dynamometer', def: 'An instrument that measures the strength of a force, based on the extension of a spring.' },
        { name: 'Action at a distance', def: 'An action one body has on another without contact, such as weight or the pull of a magnet.' },
    ],
    mistake: {
        wrong: (
            <>
                Treating mass as weight and writing that a <F>2 kg</F> body weighs <F>2 N</F>, forgetting to convert grams to kilograms before multiplying by <F>g</F>, or drawing a force vector with no direction or line of action.
            </>
        ),
        fix: (
            <>
                Mass is measured in kilograms and weight is a force measured in newtons: <F>P = m × g</F>, so a <F>2 kg</F> body weighs <F>19.6 N</F>. Convert grams to kilograms first: <F>100 g = 0.1 kg</F>. A force vector is drawn with its four elements, not with its strength alone.
            </>
        ),
    },
    rules: [
        'A mechanical action is modelled by a force vector, defined by its point of application, its line of action, its direction and its strength.',
        <>The strength of a force is measured with a dynamometer, and its unit is the newton <F>(N)</F>.</>,
        'A mechanical action may be by contact (pushing, pulling, rubbing) or at a distance (weight, a magnet).',
        <>Weight is an action at a distance exerted by the Earth on a body: <F>P = m × g</F>, with <F>g ≈ 9.8 N/kg</F>.</>,
        'Weight is a vector always pointing downwards, and its point of application is the centre of gravity of the body.',
        'If the forces on a body balance, it stays at rest or moves in a straight line at constant speed.',
    ],
    example: {
        prompt: (
            <>
                A body of mass <F>2 kg</F> rests on a horizontal table. What is its weight? And what is the reaction of the table? Then what is the weight of a body of mass <F>500 g</F>?
            </>
        ),
        steps: [
            <>Weight: <F>P = m × g</F>, with <F>m = 2 kg</F> and <F>g = 9.8 N/kg</F>.</>,
            <>So <F>P = 2 × 9.8 = 19.6 N</F>, pointing downwards.</>,
            'The body is at rest on the table, so the two forces on it balance: its weight and the reaction of the table.',
            <>The reaction of the table has the same strength, <F>19.6 N</F>, and the opposite direction, that is upwards.</>,
            <>For a body of <F>500 g</F>: <F>m = 0.5 kg</F>, and <F>P = 0.5 × 9.8 = 4.9 N</F>.</>,
            <>Taking <F>g = 10 N/kg</F> for simplicity would give <F>20 N</F>; the difference comes only from rounding.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>What is the weight of a body of mass <F>5 kg</F>, in newtons, with <F>g = 9.8 N/kg</F>?</>,
            hint: <><F>P = m × g</F></>,
            answer: (
                <>
                    <F>P = 5 × 9.8 = 49 N</F>
                </>
            ),
            accept: p7.exercises[0].accept,
            target: p7.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>A body weighs <F>19.6 N</F>. What is its mass, in kilograms?</>,
            hint: <>Divide the weight by <F>9.8</F>.</>,
            answer: (
                <>
                    <F>m = 19.6/9.8 = 2 kg</F>
                </>
            ),
            accept: p7.exercises[1].accept,
            target: p7.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>What is the unit of the strength of a force?</>,
            hint: <>The unit is named after the scientist Newton.</>,
            answer: <>The unit of the strength of a force is the newton, written <F>N</F>.</>,
            accept: [...p7.exercises[2].accept, 'the newton', 'a newton', 'newtons'],
        },
        {
            n: 4,
            prompt: <>Which instrument measures the strength of a force?</>,
            hint: <>It works from the extension of a graduated spring.</>,
            answer: <>The dynamometer, a graduated spring on which the strength of the force is read in newtons.</>,
            accept: [...p7.exercises[3].accept, 'the dynamometer', 'a dynamometer', 'spring balance'],
        },
        {
            n: 5,
            prompt: <>What is the weight of a body of mass <F>100 g</F>, in newtons, with <F>g = 9.8 N/kg</F>?</>,
            hint: <>Convert the grams to kilograms first.</>,
            answer: (
                <>
                    <F>m = 0.1 kg</F>, and <F>P = 0.1 × 9.8 = 0.98 N</F>
                </>
            ),
            accept: p7.exercises[4].accept,
            target: p7.exercises[4].target,
        },
    ],
    examIncluded: p7.examIncluded,
    examLead: <>The seventh chapter is on the grade 9 examination list according to the last published official list.</>,
    caveat: <>The sections of this chapter are not yet set out in the document of the Educational Research and Development Centre, which lists chapter titles only, so they need a teacher’s review.</>,
};
