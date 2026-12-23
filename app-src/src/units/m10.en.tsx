import React from 'react';
import { F, Lesson } from '../lesson';
import { m10Figures } from './m10-figures';
import { m10 } from './m10';

/* English version of unit 10. Arabic original: m10.tsx. French version: m10.fr.tsx.
   Accepted answers come from the Arabic exercise so the three languages agree. */

export const m10en: Lesson = {
    title: 'Translations and vectors',
    fact: 'Mathematics · Unit 10 · Translations and vectors',
    intro:
        'This unit covers the vector and the translation, equal vectors and their sum, and the coordinates of a vector in a coordinate plane. It ends with five exercises checked instantly.',
    figures: m10Figures,
    explain: [
        'A vector has a start point and an end point, and it is described by its direction, its sense and its length: we write AB, from A to B.',
        'Two vectors are equal when they have the same length, the same direction and the same sense, even if they sit elsewhere on the figure.',
        'A translation moves every point by the same vector, so it keeps lengths, parallel lines and angles unchanged.',
        'We add two vectors that follow each other with Chasles’ relation: AB + BC = AC, where the middle point disappears.',
        'In a coordinate plane, the coordinates of the vector AB are (x_B − x_A ; y_B − y_A), and the image of M(x ; y) under the translation of vector u(a ; b) is M′(x + a ; y + b).',
    ],
    terms: [
        { name: 'Vector', sym: 'AB', def: <>An object fixed by a start point <F>A</F> and an end point <F>B</F>, with a direction, a sense and a length.</> },
        { name: 'Length of a vector', sym: 'AB', def: <>The distance between its start and its end, that is the length of the segment <span className="app-end"><F>[AB]</F>.</span></> },
        { name: 'Translation', def: <>A transformation that sends every point <F>M</F> to a point <F>M′</F> with <F>MM′ = u</F>, where <F>u</F> is a fixed vector.</> },
        { name: 'Translation vector', sym: 'u', def: 'The vector that defines the translation: its direction, its sense and its length.' },
        { name: 'Equal vectors', def: <><F>AB = CD</F> when the two vectors have the same length, the same direction and the same sense.</> },
        { name: 'Chasles’ relation', def: <>For three points <F>A</F>, <F>B</F> and <F>C</F>: <F>AB + BC = AC</F></> },
        { name: 'Opposite vector', def: <><F>−AB = BA</F>: same direction and same length, but the opposite sense.</> },
        { name: 'Coordinates of a vector', def: <>If <F>A(x_A ; y_A)</F> and <F>B(x_B ; y_B)</F>, then <F>AB(x_B − x_A ; y_B − y_A)</F></> },
    ],
    mistake: {
        wrong: (
            <>
                Mixing up a vector and a segment and thinking <F>AB</F> and <F>BA</F> are the same vector, subtracting the coordinates instead of adding them
                when finding the image of a point, or writing the vector’s coordinates the other way round, <F>(x_A − x_B ; y_A − y_B)</F>.
            </>
        ),
        fix: (
            <>
                A vector has a sense: <F>AB ≠ BA</F>, and the opposite of <F>AB</F> is <F>BA</F>. A vector’s coordinates are end minus start, while the image of
                a point under a translation is found by adding: <F>M′(x + a ; y + b)</F>.
            </>
        ),
    },
    rules: [
        <>A translation keeps lengths, parallel lines and angles, and turns a line into a line parallel to it.</>,
        <>If <F>M′</F> is the image of <F>M</F> under the translation of vector <F>u</F>, then <F>MM′ = u</F>; every point takes its image under that same vector.</>,
        <><F>AB = CD</F> means the quadrilateral <F>ABDC</F> is a parallelogram, so <F>[AB]</F> and <F>[CD]</F> are parallel and of equal length.</>,
        <>Chasles’ relation: <F>AB + BC = AC</F>, used to add two vectors that follow each other.</>,
        <>The coordinates of the vector <F>AB</F> are the end coordinates minus the start coordinates: <F>(x_B − x_A ; y_B − y_A)</F></>,
        <>The image of the point <F>M(x ; y)</F> under the translation of vector <F>u(a ; b)</F> is the point <F>M′(x + a ; y + b)</F></>,
        <>A translation does not change direction: the image of a line is a parallel line, and the image of a segment is a segment of the same length.</>,
    ],
    example: {
        prompt: (
            <>
                In a coordinate plane, <F>A(1 ; 2)</F> and <span className="app-end"><F>B(4 ; 3)</F>.</span> Let <F>u = AB</F>, and <span className="app-end"><F>M(2 ; 0)</F>.</span> What are the coordinates of the vector <F>u</F>? What is the image of <F>M</F> under the translation of vector <F>u</F>? And the image of <F>A</F>?
            </>
        ),
        steps: [
            <>Work out the coordinates of the vector: <F>AB(4 − 1 ; 3 − 2) = AB(3 ; 1)</F></>,
            <>So the translation moves every point <F>3</F> across and <F>1</F> up.</>,
            <>The image of <F>M(2 ; 0)</F> is <F>M′(2 + 3 ; 0 + 1) = M′(5 ; 1)</F></>,
            <>Check: <F>MM′(5 − 2 ; 1 − 0) = MM′(3 ; 1)</F>, which is <F>u</F>, so the image is right.</>,
            <>The image of <F>A</F> under the same translation is the point <F>A′</F> with <F>AA′ = AB</F>, so it is <F>B</F> itself.</>,
            <>And by Chasles’ relation: <F>AB + BM′ = AM′</F>, so the points satisfy the same sum.</>,
            <>If <F>C(1 ; 5)</F>, its image is <F>C′(1 + 3 ; 5 + 1) = C′(4 ; 6)</F></>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>If <F>A(2 ; 1)</F> and <F>B(5 ; 5)</F>, what is the x-coordinate of the vector <F>AB</F>?</>,
            hint: <>The x-coordinate of the vector is <F>x_B − x_A</F>.</>,
            answer: <><F>AB(5 − 2 ; 5 − 1) = AB(3 ; 4)</F>, so the x-coordinate is <F>3</F> and the y-coordinate <F>4</F>.</>,
            accept: m10.exercises[0].accept,
            target: m10.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>The point <F>M(1 ; 2)</F> and the translation of vector <span className="app-end"><F>u(2 ; 3)</F>.</span> What is the y-coordinate of the image of <F>M</F>?</>,
            hint: <>Add the y-coordinate <F>2</F> and the y-coordinate <span className="app-end"><F>3</F>.</span></>,
            answer: <><F>M′(1 + 2 ; 2 + 3) = M′(3 ; 5)</F>, so the y-coordinate is <F>5</F>.</>,
            accept: m10.exercises[1].accept,
            target: m10.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>By Chasles’ relation, which vector equals <F>AB + BC</F>?</>,
            hint: <>The end of the first vector is the start of the second.</>,
            answer: <><F>AB + BC = AC</F>, because the two middle points cancel out.</>,
            accept: m10.exercises[2].accept,
            target: m10.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>If <F>AB = CD</F>, what kind of quadrilateral is <F>ABDC</F>?</>,
            hint: <>Two segments that are parallel and of equal length.</>,
            answer: <>The quadrilateral <F>ABDC</F> is a parallelogram, because its sides <F>[AB]</F> and <F>[CD]</F> are parallel and of equal length.</>,
            accept: m10.exercises[3].accept,
            target: m10.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>Which vector is the opposite of the vector <F>AB</F>?</>,
            hint: <>The sense reverses, and the start becomes the end.</>,
            answer: <><F>−AB = BA</F>: same direction and same length, but the opposite sense.</>,
            accept: m10.exercises[4].accept,
            target: m10.exercises[4].target,
        },
    ],
    examIncluded: m10.examIncluded,
    examLead: <>The tenth unit is not in the intermediate certificate exam list, according to the last official published list.</>,
};
