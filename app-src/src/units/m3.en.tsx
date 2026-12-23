import React from 'react';
import { F, Lesson } from '../lesson';
import { m3Figures } from './m3-figures';
import { m3 } from './m3';

/* English version of unit 3. Arabic original: m3.tsx. French version: m3.fr.tsx.
   Accepted answers come from the Arabic exercise so the three languages agree. */

export const m3en: Lesson = {
    title: 'Lines and circles',
    fact: 'Mathematics · Unit 3 · Lines and circles',
    intro:
        'This unit covers how a line and a circle can meet, the distance from a point to a line, and the tangents drawn from a point to a circle. It ends with five exercises checked instantly.',
    figures: m3Figures,
    explain: [
        'A line and a circle can meet at two points, at one point, or not at all. What decides it is the distance from the centre of the circle to the line.',
        'The distance from a point to a line is the length of the perpendicular dropped from the point onto the line: it is the shortest distance between the two.',
        'We compare that distance d with the radius r: if d is larger there is no common point; if they are equal the line is tangent at one point; if d is smaller the line cuts the circle at two points.',
        'A tangent is perpendicular to the radius at the point of contact, which lets us work out lengths with Pythagoras.',
        'The two tangents drawn from an outside point have the same length, and the perpendicular from the centre to a chord passes through the midpoint of the chord.',
    ],
    terms: [
        { name: 'Circle', def: <>The set of points at the same distance from a fixed point <F>O</F>. That point <F>O</F> is the centre.</> },
        { name: 'Radius', sym: 'r', def: 'The distance from the centre to any point on the circle.' },
        { name: 'Chord', def: 'A segment joining two points of the circle.' },
        { name: 'Diameter', def: 'A chord that passes through the centre; its length is twice the radius.' },
        {
            name: 'Distance from a point to a line',
            def: <>The length of the segment <F>[OH]</F>, where <F>H</F> is the foot of the perpendicular from <F>O</F> to the line. It is the shortest distance between the two.</>,
        },
        { name: 'Tangent', def: 'A line that meets the circle at exactly one point. That point is the point of contact.' },
        { name: 'Secant', def: 'A line that meets the circle at two points.' },
    ],
    mistake: {
        wrong: (
            <>
                Comparing the distance from the centre to the line with the diameter instead of the radius, or counting common points without
                comparing at all, and taking a tangent for a secant with two points.
            </>
        ),
        fix: (
            <>
                Always compare with the radius <F>r</F>: <F>d &gt; r</F> the line is outside, <F>d = r</F> it is tangent at one point,{' '}
                <F>d &lt; r</F> it cuts the circle at two points. The diameter is <F>2r</F> and plays no part in the comparison.
            </>
        ),
    },
    rules: [
        <>The distance from a point <F>O</F> to a line is the length of the perpendicular dropped from <F>O</F> onto the line; it is the shortest distance between the point and the line.</>,
        <>
            Let <F>d</F> be the distance from the centre of the circle to a line, and <F>r</F> the radius:
            <span className="app-case"><span className="app-case-code">d &gt; r</span><span className="app-case-text">No common point, the line is outside the circle.</span></span>
            <span className="app-case"><span className="app-case-code">d = r</span><span className="app-case-text">One common point, the line is tangent.</span></span>
            <span className="app-case"><span className="app-case-code">d &lt; r</span><span className="app-case-text">Two common points, the line is secant.</span></span>
        </>,
        <>A tangent to a circle is perpendicular to the radius at the point of contact. Conversely, if a line is perpendicular to a radius at its endpoint, it is tangent to the circle.</>,
        <>
            From a point <F>M</F> outside the circle we draw two tangents <F>[MA]</F> and <F>[MB]</F>, and they have the same length: <span className="app-end"><F>MA = MB</F>.</span> The line <F>(MO)</F> splits the angle <span className="app-end"><F>AMB</F></span> into two equal angles.
        </>,
        <>
            The triangle <F>OMA</F> is right-angled at <F>A</F>, so Pythagoras applies: <span className="app-end"><F>OM² = OA² + MA²</F>.</span> From it we get the length of the tangent once we know <F>OM</F> and the radius.
        </>,
        'The perpendicular dropped from the centre onto a chord passes through the midpoint of that chord. So half the chord is the square root of the radius squared minus the distance from the centre to the chord squared.',
    ],
    example: {
        prompt: (
            <>
                A circle with centre <F>O</F> and radius <F>5</F>, and a line <F>(Δ)</F> at distance <span className="app-end"><F>3</F></span> from <F>O</F>. Where is <F>(Δ)</F> in relation to the circle, and how long is the chord it cuts? Then, from a point <F>M</F> with <F>OM = 13</F>, how long is the tangent?
            </>
        ),
        steps: [
            <>The distance is <F>d = 3</F> and the radius is <span className="app-end"><F>r = 5</F>.</span> Since <F>3 &lt; 5</F> the line is secant: it cuts the circle at two points.</>,
            <>Let <F>H</F> be the foot of the perpendicular from the centre to the line, and <F>A</F> one of the points of intersection. The triangle <F>OHA</F> is right-angled at <F>H</F>.</>,
            <>By Pythagoras: <F>OA² = OH² + AH²</F>, that is <F>25 = 9 + AH²</F>, so <F>AH² = 16</F> and <F>AH = 4</F>.</>,
            <>The perpendicular from the centre to the chord passes through its midpoint, so the chord is <F>2 × 4 = 8</F>.</>,
            <>For the tangent from <F>M</F>: let <F>A</F> be the point of contact. The triangle <F>OMA</F> is right-angled at <F>A</F>, because the tangent is perpendicular to the radius.</>,
            <>By Pythagoras: <F>OM² = OA² + MA²</F>, that is <F>169 = 25 + MA²</F>, so <F>MA² = 144</F> and <F>MA = 12</F>.</>,
            <>The second tangent from <F>M</F> has the same length, <F>12</F>, because the two tangents drawn from an outside point are equal.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>A circle of radius <F>4</F>, and a line at distance <span className="app-end"><F>6</F></span> from the centre. How many common points are there?</>,
            hint: <>Compare the distance <F>d</F> with the radius <F>r</F>.</>,
            answer: <>Since <F>6 &gt; 4</F>, that is <F>d &gt; r</F>, the line is outside the circle. There are no common points.</>,
            accept: m3.exercises[0].accept,
            target: m3.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>A circle of radius <F>5</F>, and a line at distance <span className="app-end"><F>5</F></span> from the centre. How many common points are there?</>,
            hint: <>Watch the case where the distance and the radius are equal.</>,
            answer: <>Since <F>d = r = 5</F> the line is tangent to the circle. There is one common point.</>,
            accept: m3.exercises[1].accept,
            target: m3.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>A chord of a circle of radius <F>10</F> lies at distance <span className="app-end"><F>6</F></span> from the centre. How long is the chord?</>,
            hint: <>Use the right triangle: the radius is its hypotenuse and the distance from the centre to the chord is one of the legs. Then double the result.</>,
            answer: (
                <>
                    Half the chord is <F>√(100 − 36) = √64 = 8</F>, so the chord is <span className="app-end"><F>16</F>.</span>
                </>
            ),
            accept: m3.exercises[2].accept,
            target: m3.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>From a point <F>M</F> outside a circle of radius <F>5</F>, we know that <span className="app-end"><F>OM = 13</F>.</span> How long is the tangent drawn from <F>M</F> to the circle?</>,
            hint: <>The triangle <F>OMA</F> is right-angled at the point of contact: use Pythagoras.</>,
            answer: (
                <>
                    <F>MA² = OM² − OA² = 169 − 25 = 144</F>, so the tangent is <F>MA = 12</F>.
                </>
            ),
            accept: m3.exercises[3].accept,
            target: m3.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>A circle with centre <F>O</F>, and a line tangent at a point <span className="app-end"><F>A</F>.</span> What is the angle between the radius <F>[OA]</F> and that line? Give the measure in degrees.</>,
            hint: <>The property of the tangent at the point of contact.</>,
            answer: <>The tangent is perpendicular to the radius at the point of contact, so the angle is a right angle: 90 degrees.</>,
            accept: m3.exercises[4].accept,
            target: m3.exercises[4].target,
        },
    ],
    examIncluded: m3.examIncluded,
    examLead: <>The third unit is on the Grade 9 exam list according to the last published official list.</>,
};
