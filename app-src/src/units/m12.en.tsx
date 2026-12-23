import React from 'react';
import { F, Lesson } from '../lesson';
import { m12Figures } from './m12-figures';
import { m12 } from './m12';

/* English version of unit 12. Arabic original: m12.tsx. French version: m12.fr.tsx.
   Accepted answers come from the Arabic exercise so the three languages agree. */

export const m12en: Lesson = {
    title: 'Similar triangles',
    fact: 'Mathematics · Unit 12 · Similar triangles',
    intro:
        'This unit covers similar triangles and the conditions for similarity, the ratio between perimeters and between areas, and the link to Thales’ property. It ends with five exercises checked instantly.',
    figures: m12Figures,
    explain: [
        'Two similar triangles have the same shape at different sizes: their corresponding angles are equal and their corresponding sides are in proportion.',
        'The similarity ratio k is a side of the second triangle divided by the corresponding side of the first, and it is the same ratio for every pair of corresponding sides.',
        'Two triangles are similar as soon as two angles are equal, or the three sides are in proportion, or one angle is equal and the two sides around it are in proportion.',
        'The ratio of the perimeters is the similarity ratio k, while the ratio of the areas is its square, k².',
        'Thales’ property is a special case of similarity: a line parallel to one side cuts the other two sides and forms a triangle similar to the original one.',
    ],
    terms: [
        { name: 'Similar triangles', def: 'Two triangles whose corresponding angles are equal and whose corresponding sides are in proportion.' },
        { name: 'Similarity ratio', sym: 'k', def: 'A side of the second triangle divided by the corresponding side of the first.' },
        { name: 'AAA condition', def: 'If two angles of one triangle equal two angles of another, the two triangles are similar.' },
        { name: 'SAS condition', def: 'If one angle is equal and the two sides around it are in proportion, the triangles are similar.' },
        { name: 'SSS condition', def: 'If the three sides of one triangle are in proportion to the corresponding sides of another, the triangles are similar.' },
        { name: 'Ratio of perimeters', def: <>The ratio of the perimeters of two similar triangles is the similarity ratio <span className="app-end"><F>k</F>.</span></> },
        { name: 'Ratio of areas', def: <>The ratio of the areas of two similar triangles is <F>k²</F>, the square of the similarity ratio.</> },
    ],
    mistake: {
        wrong: (
            <>
                Thinking the ratio of the areas is the similarity ratio itself instead of its square, mixing up the order of the proportion by putting the side
                of the first triangle on top one time and the second another, or using sides that do not correspond.
            </>
        ),
        fix: (
            <>
                Always write the proportion with corresponding sides and in the same order, and remember that the ratio of perimeters is <F>k</F> and the ratio
                of areas is <F>k²</F>. If the triangle grows, <F>k &gt; 1</F>; if it shrinks, <F>k &lt; 1</F>.
            </>
        ),
    },
    rules: [
        <>Two equal angles are enough for the triangles to be similar, because the third angle is then equal as well.</>,
        <>In two similar triangles, the corresponding angles are equal and the corresponding sides are in proportion with the same ratio <span className="app-end"><F>k</F>.</span></>,
        <>If <F>k &lt; 1</F> the second triangle is a reduction of the first; if <F>k &gt; 1</F> it is an enlargement.</>,
        <>The ratio of the perimeters is <F>k</F>, and the ratio of the areas is <F>k²</F></>,
        <>Thales’ property: a line parallel to one side of a triangle cuts the other two sides and forms a triangle similar to the original one.</>,
        <>In the Thales configuration, the ratio of the two cut sides equals the ratio of the two whole sides.</>,
        <>To write a proportion correctly, put corresponding sides on top and underneath in the same order.</>,
    ],
    example: {
        prompt: (
            <>
                Triangle <F>ABC</F> has <F>AB = 6</F>, <F>AC = 9</F> and <span className="app-end"><F>BC = 12</F>.</span> Triangle <F>DEF</F> is similar to it; side <F>DE</F> corresponds to <F>AB</F> and measures <span className="app-end"><F>4</F>.</span> What is the similarity ratio? What are the lengths <F>EF</F> and <F>DF</F>? And the ratios of the perimeters and the areas?
            </>
        ),
        steps: [
            <>The similarity ratio is the side of the second over the corresponding side of the first: <F>k = DE ÷ AB = 4 ÷ 6 = 2/3</F></>,
            <>Side <F>EF</F> corresponds to <F>BC</F>, so <F>EF = 12 × 2/3 = 8</F></>,
            <>Side <F>DF</F> corresponds to <F>AC</F>, so <F>DF = 9 × 2/3 = 6</F></>,
            <>Perimeter of the first: <F>6 + 9 + 12 = 27</F>; perimeter of the second: <F>4 + 6 + 8 = 18</F></>,
            <>Check the ratio of the perimeters: <F>18 ÷ 27 = 2/3</F>, which is indeed <F>k</F>.</>,
            <>The ratio of the areas is <F>k² = (2/3)² = 4/9</F>, so the area of the second is smaller than that of the first.</>,
            <>And since <F>k &lt; 1</F>, triangle <F>DEF</F> is a reduction of triangle <F>ABC</F> at ratio <F>2/3</F></>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Two similar triangles have a similarity ratio of <span className="app-end"><F>2/3</F>.</span> A side of the first triangle measures <F>12</F>: what is the length of the corresponding side of the second?</>,
            hint: <>Multiply the length by the similarity ratio.</>,
            answer: <><F>12 × 2/3 = 8</F></>,
            accept: m12.exercises[0].accept,
            target: m12.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>Two similar triangles have a similarity ratio of <span className="app-end"><F>3</F>.</span> The perimeter of the first is <F>10</F>: what is the perimeter of the second?</>,
            hint: <>The ratio of the perimeters is the similarity ratio.</>,
            answer: <><F>10 × 3 = 30</F></>,
            accept: m12.exercises[1].accept,
            target: m12.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>Two similar triangles have a similarity ratio of <span className="app-end"><F>2</F>.</span> What is the ratio of their areas?</>,
            hint: <>The ratio of the areas is the square of the similarity ratio.</>,
            answer: <><F>k² = 2² = 4</F>, so the area of the second is four times that of the first.</>,
            accept: m12.exercises[2].accept,
            target: m12.exercises[2].target,
        },
        {
            n: 4,
            prompt: (
                <>
                    In triangle <F>ABC</F>, point <F>M</F> is on <F>[AB]</F> and point <F>N</F> on <F>[AC]</F>, and the line <F>(MN)</F> is parallel to <span className="app-end"><F>(BC)</F>.</span> If <F>AM = 3</F>, <F>AB = 9</F> and <F>AN = 2</F>, what is the length <F>AC</F>?
                </>
            ),
            hint: <>By Thales: <F>AM/AB = AN/AC</F></>,
            answer: <><F>3/9 = 2/AC</F>, so <F>AC = 2 × 3 = 6</F></>,
            accept: m12.exercises[3].accept,
            target: m12.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>Two similar triangles have an area of <F>9</F> for the first and <span className="app-end"><F>36</F>.</span> for the second. What is the similarity ratio from the first to the second?</>,
            hint: <>The ratio of the areas is <F>9/36</F>, and the similarity ratio is its square root.</>,
            answer: <><F>k² = 9/36 = 1/4</F>, so <F>k = 1/2</F></>,
            accept: m12.exercises[4].accept,
            target: m12.exercises[4].target,
        },
    ],
    examIncluded: m12.examIncluded,
    examLead: <>The twelfth unit is not in the intermediate certificate exam list, according to the last official published list.</>,
};
