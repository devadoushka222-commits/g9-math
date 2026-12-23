import React from 'react';
import { F, Lesson } from '../lesson';
import { m6Figures } from './m6-figures';
import { m6 } from './m6';

/* English version of unit 6. Arabic original: m6.tsx. French version: m6.fr.tsx.
   Accepted answers come from the Arabic exercise so the three languages agree. */

export const m6en: Lesson = {
    title: 'Thales proportionality theorem',
    fact: 'Mathematics · Unit 6 · Thales proportionality theorem',
    intro:
        'This unit covers Thales’ theorem in a triangle, its converse which proves that two lines are parallel, and how to work out unknown lengths with proportions. It ends with five exercises checked instantly.',
    figures: m6Figures,
    explain: [
        'Thales’ theorem links parallel lines in a triangle to ratios of lengths: the parallel line forces three ratios to be equal.',
        'In triangle ABC, if M lies on [AB], N lies on [AC] and (MN) is parallel to (BC), then the three ratios AM/AB, AN/AC and MN/BC are equal.',
        'The converse runs the other way: if the two ratios on the sides are equal, taken in the same order from the vertex, then the line joining the two points is parallel to the third side.',
        'To find an unknown length we write the proportion and then cross-multiply.',
        'The order of the points is a condition that cannot be skipped, especially in the converse: if a point lies outside the segment the figure changes and the lines need not be parallel.',
    ],
    terms: [
        { name: 'Ratio of two segments', def: <>The length of the first segment divided by the length of the second, for example <F>AM/AB</F>.</> },
        { name: 'Proportional segments', def: 'Segments whose lengths satisfy equal ratios.' },
        { name: 'Parallel lines', def: <>Two lines that never meet, written <F>(MN) ∥ (BC)</F>.</> },
        { name: 'Thales’ theorem', def: 'If a line is parallel to one side of a triangle, it cuts the other two sides into segments proportional to the whole sides.' },
        { name: 'Converse of Thales’ theorem', def: 'If two equal ratios are marked on two sides of a triangle, in the same order from the vertex, then the line joining the two points is parallel to the third side.' },
        { name: 'Scale factor', sym: 'k', def: <>The ratio of a length in the small triangle to the matching length in the large triangle, <F>k = AM/AB</F>.</> },
        { name: 'Order of the points', def: <>The point <F>M</F> on segment <F>[AB]</F> and the point <F>N</F> on <F>[AC]</F>, on the same side of vertex <F>A</F>.</> },
    ],
    mistake: {
        wrong: (
            <>
                Writing the ratio upside down, for example <F>AB/AM</F> instead of <F>AM/AB</F>, or mixing the two triangles by putting a length of the large triangle
                on top and a length of the small one underneath.
            </>
        ),
        fix: (
            <>
                Always write the ratio from the same vertex: the distance from the vertex on top and the whole length underneath, in both ratios. And check that the two
                ratios really are equal before you conclude that the lines are parallel in the converse.
            </>
        ),
    },
    rules: [
        <>Thales’ theorem: in triangle <F>ABC</F>, if <F>M</F> lies on <F>[AB]</F>, <F>N</F> on <F>[AC]</F> and <F>(MN) ∥ (BC)</F>, then <F>AM/AB = AN/AC = MN/BC</F>.</>,
        <>Converse: if <F>M</F> lies on <F>[AB]</F> and <F>N</F> on <F>[AC]</F> in the same order from <F>A</F>, and <F>AM/AB = AN/AC</F>, then <F>(MN) ∥ (BC)</F>.</>,
        <>To find an unknown length we write the proportion and cross-multiply, for example <F>AN = AC × AM/AB</F>.</>,
        <>Triangle <F>AMN</F> is a scaled copy of triangle <F>ABC</F> with factor <F>k = AM/AB</F>: each length is the matching length of the large triangle multiplied by <F>k</F>.</>,
        <>The order of the points is a condition of the converse: two equal ratios are not enough if one point lies outside the segment, because the figure is different.</>,
        <>If parallel lines cut two intersecting lines, the matching segments on the two lines are proportional.</>,
    ],
    example: {
        prompt: (
            <>
                In triangle <F>ABC</F>: <F>AB = 6</F>, <F>AC = 9</F> and <span className="app-end"><F>BC = 12</F>.</span> Point <F>M</F> lies on <F>[AB]</F> with <F>AM = 4</F>, and point <F>N</F> lies on <F>[AC]</F> with <span className="app-end"><F>(MN) ∥ (BC)</F>.</span> What are <F>AN</F> and <F>MN</F>? And what is the scale factor?
            </>
        ),
        steps: [
            <>Start with the ratio we know: <F>AM/AB = 4/6 = 2/3</F>.</>,
            <>By Thales’ theorem: <F>AM/AB = AN/AC</F>, that is <F>2/3 = AN/9</F>.</>,
            <>Cross-multiplying: <F>AN = 9 × 2/3 = 6</F>.</>,
            <>With the third ratio: <F>MN/BC = 2/3</F>, that is <F>MN/12 = 2/3</F>, so <F>MN = 12 × 2/3 = 8</F>.</>,
            <>The scale factor is <F>k = 2/3</F>: indeed <F>6 × 2/3 = 4</F>, <F>9 × 2/3 = 6</F> and <F>12 × 2/3 = 8</F>, which matches the lengths we found.</>,
            <>The other way round: with <F>AM = 4</F> and <F>AN = 5</F> we would get <F>4/6 = 2/3</F> and <F>5/9</F>, two different ratios, so we could not conclude that the lines are parallel.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>In triangle <F>ABC</F>: <F>AB = 6</F> and <span className="app-end"><F>AC = 9</F>.</span> <F>M</F> lies on <F>[AB]</F> with <F>AM = 2</F>, and <span className="app-end"><F>(MN) ∥ (BC)</F>.</span> What is <F>AN</F>?</>,
            hint: <>Write <F>AM/AB = AN/AC</F> and then cross-multiply.</>,
            answer: <><F>AM/AB = 2/6 = 1/3</F>, and <F>AN = 9 × 1/3 = 3</F>.</>,
            accept: m6.exercises[0].accept,
            target: m6.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>In triangle <F>ABC</F>: <F>AB = 8</F> and <span className="app-end"><F>BC = 12</F>.</span> <F>M</F> lies on <F>[AB]</F> with <F>AM = 6</F>, and <span className="app-end"><F>(MN) ∥ (BC)</F>.</span> What is <F>MN</F>?</>,
            hint: <>The ratio <F>AM/AB</F> is <F>6/8</F>, and it is the same as <F>MN/BC</F>.</>,
            answer: <><F>AM/AB = 6/8 = 3/4</F>, and <F>MN = 12 × 3/4 = 9</F>.</>,
            accept: m6.exercises[1].accept,
            target: m6.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>In triangle <F>ABC</F>: <F>AB = 5</F> and <span className="app-end"><F>AC = 7</F>.</span> <F>M</F> lies on <F>[AB]</F> with <F>AM = 2.5</F>, and <F>N</F> lies on <F>[AC]</F> with <span className="app-end"><F>AN = 3.5</F>.</span> Is <F>(MN) ∥ (BC)</F>?</>,
            hint: <>Work out both ratios and compare them.</>,
            answer: <><F>AM/AB = 2.5/5 = 0.5</F> and <span className="app-end"><F>AN/AC = 3.5/7 = 0.5</F>.</span> The ratios are equal and the points are in order, so the converse gives <span className="app-end"><F>(MN) ∥ (BC)</F>.</span></>,
            accept: m6.exercises[2].accept,
            target: m6.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>In triangle <F>ABC</F>: <F>AB = 4</F> and <span className="app-end"><F>AC = 6</F>.</span> <F>M</F> lies on <F>[AB]</F> with <F>AM = 3</F>, and <F>N</F> lies on <F>[AC]</F> with <span className="app-end"><F>AN = 4</F>.</span> Is <F>(MN) ∥ (BC)</F>?</>,
            hint: <>Compare <F>3/4</F> with <F>4/6</F>.</>,
            answer: <><F>AM/AB = 3/4 = 0.75</F> and <span className="app-end"><F>AN/AC = 4/6 ≈ 0.67</F>.</span> The ratios are different, so the lines are not parallel.</>,
            accept: m6.exercises[3].accept,
            target: m6.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>In triangle <F>ABC</F>: <F>AB = 5</F> and <span className="app-end"><F>BC = 10</F>.</span> <F>M</F> lies on <F>[AB]</F> with <F>AM = 3</F>, and <span className="app-end"><F>(MN) ∥ (BC)</F>.</span> What is <F>MN</F>?</>,
            hint: <>The ratio <F>3/5</F> is the same as <F>MN/10</F>.</>,
            answer: <><F>AM/AB = 3/5</F>, and <F>MN = 10 × 3/5 = 6</F>.</>,
            accept: m6.exercises[4].accept,
            target: m6.exercises[4].target,
        },
    ],
    examIncluded: m6.examIncluded,
    examLead: <>The sixth unit is on the grade 9 exam syllabus according to the last published official list.</>,
};
