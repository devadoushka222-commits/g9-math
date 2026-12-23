import React from 'react';
import { F, Lesson } from '../lesson';
import { m1Figures } from './m1-figures';
import { m1 } from './m1';

/* English version of unit 1. The Arabic original is m1.tsx; the French version is m1.fr.tsx.
   Exercises keep the Arabic accepted answers (accept, target) so a student who switches
   language sees the same exercise with the same correct answer. */

export const m1en: Lesson = {
    title: 'Real numbers',
    fact: 'Mathematics · Unit 1 · Real numbers',
    intro:
        'This unit covers the sets of numbers, the difference between a rational and an irrational number, absolute value, and where numbers sit on the number line. It ends with five exercises checked instantly.',
    figures: m1Figures,
    explain: [
        'Every number you use this year is a real number: it sits at exactly one point on the number line.',
        'The four sets fit inside one another: every natural number is an integer, every integer is rational, and every rational number is real.',
        <>A number is rational if it can be written as a fraction of two integers; if it cannot, it is irrational, like <F>√2</F>.</>,
        'Absolute value measures the distance from zero, so it is never negative.',
        'Every number has an opposite, which flips its sign, and a reciprocal, which turns the fraction over when the number is not zero.',
    ],
    terms: [
        { name: 'Natural number', sym: 'ℕ', def: <>The numbers we count with: <F ltr>0, 1, 2, 3, …</F></> },
        { name: 'Integer', sym: 'ℤ', def: <>The natural numbers and their opposites: <F ltr>…, −2, −1, 0, 1, 2, …</F></> },
        {
            name: 'Rational number',
            sym: 'ℚ',
            def: 'Any number that can be written as a fraction whose numerator and denominator are integers, with a non-zero denominator.',
        },
        {
            name: 'Irrational number',
            def: <>A number that is not rational. It cannot be written as a fraction, and its decimal expansion is infinite and non-repeating, like <F>√2</F> and <F>π</F>.</>,
        },
        { name: 'Real number', sym: 'ℝ', def: 'All rational and irrational numbers. Every real number is one point on the line, and every point is one real number.' },
        { name: 'Absolute value', sym: '|x|', def: 'The distance of the number from zero on the line. It is never negative.' },
        {
            name: 'Opposite and reciprocal',
            def: <>The opposite of <F>x</F> is <F>−x</F>, and their sum is zero. Its reciprocal is <F>1/x</F>, and their product is one when the number is not zero.</>,
        },
    ],
    mistake: {
        wrong: (
            <>
                Mixing up the opposite and the reciprocal: a student takes <F>4/3</F> as the opposite of <F>3/4</F>.
            </>
        ),
        fix: (
            <>
                The opposite changes only the sign, so the fraction stays as it is: the opposite of <F>3/4</F> is <F>−3/4</F>. The
                reciprocal turns the numerator and denominator over: the reciprocal of <F>3/4</F> is <F>4/3</F>.
            </>
        ),
    },
    rules: [
        <>
            Every natural number is an integer, every integer is rational, and every rational number is real. The sets sit inside one another.
            <span className="app-formula"><F ltr>ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ</F></span>
        </>,
        'A number is rational if it can be written as a fraction with integer numerator and denominator, the denominator not zero. Its decimal expansion is either finite or repeating.',
        'An irrational number cannot be written as a fraction, and its decimal expansion is infinite and non-repeating.',
        'Every real number is one point on the line, and every point is one real number. The order of the points matches the order of the numbers.',
        'The absolute value of a positive number or of zero is the number itself; the absolute value of a negative number is its opposite. It is never negative.',
        <>
            The square root <F>√a</F> is defined for <F>a ≥ 0</F>, and its square gives the number back: <F>(√a)² = a</F>. Be careful:{' '}
            <F>√(a²)</F> equals <F>|a|</F>, not <F>a</F>, when the number is negative.
        </>,
    ],
    example: {
        prompt: (
            <>
                Classify these numbers, then put them in increasing order: <F>−3</F>, <F>7/4</F>, <F>√9</F>, <F>√5</F>,{' '}
                <F ltr>0.121212…</F> and <F>π</F>
            </>
        ),
        steps: [
            <>The number <F>−3</F> is a negative integer, so it is rational and real.</>,
            <>The number <F>7/4</F> is a fraction of two integers, so it is rational. Its value is <F>1.75</F>, and its decimal expansion is finite.</>,
            <>The number <F>√9</F> equals <F>3</F>, so it is natural, and therefore an integer and rational.</>,
            <>The number <F>√5</F> is irrational, because its decimal expansion is infinite and non-repeating. Its value is about <F>2.2360679</F>.</>,
            <>The number <F ltr>0.121212…</F> repeats, so it is rational, and it equals <F>4/33</F> once simplified.</>,
            <>The number <F>π</F> is irrational, because its decimal expansion is infinite and non-repeating. Its value is about <F>3.14159265</F>.</>,
            <>
                The six numbers in increasing order:
                <span className="app-formula"><F ltr>−3 &lt; 0.121212… &lt; 7/4 &lt; √5 &lt; π</F></span>
            </>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>The number <F>−7</F> is a negative integer. What is the smallest of the three sets it belongs to? Write: natural, integer, or rational.</>,
            hint: <>The natural numbers start at zero and go up; is <F>−7</F> one of them?</>,
            answer: <>The smallest set it belongs to is the integers. The number <F>−7</F> is an integer, but not a natural number because it is negative. It is also rational and real, because every integer is rational.</>,
            accept: [...m1.exercises[0].accept, 'integer', 'integers', 'whole number'],
        },
        {
            n: 2,
            prompt: <>The number <F ltr>0.454545…</F> has a repeating decimal expansion. Write it as a fraction in its simplest form.</>,
            hint: <>Call the number <F>x</F>, multiply both sides by <F>100</F>, then subtract <F>x</F> from the result.</>,
            answer: (
                <>
                    Let <F>x = 0.454545…</F>, so <F>100x = 45.454545…</F>. Subtracting gives <F>99x = 45</F>, so <F>x = 45/99</F>, and
                    dividing by <F>9</F> gives <F>5/11</F>, the simplest form of the fraction.
                </>
            ),
            accept: m1.exercises[1].accept,
            target: m1.exercises[1].target,
            closeMessage: <>The value is right, but the fraction is not in its simplest form. Divide the numerator and the denominator by <F>9</F>.</>,
        },
        {
            n: 3,
            prompt: <>Which is greater: <F>√50</F> or <F>7</F>? Write the greater one.</>,
            hint: <>Compare <F>50</F> with <F>49</F>, and remember that <F>√49 = 7</F>.</>,
            answer: (
                <>
                    <F>√50</F> is greater. Since <F>50 &gt; 49</F>, we get <F>√50 &gt; √49 = 7</F>. The value of <F>√50</F> is about{' '}
                    <F>7.07</F>, which is more than seven.
                </>
            ),
            accept: m1.exercises[2].accept,
        },
        {
            n: 4,
            prompt: <>Work out <F>|2 − 9|</F></>,
            hint: <>Work out what is between the bars first, then take its distance from zero.</>,
            answer: <><F>2 − 9 = −7</F>, and <F>|−7| = 7</F>, because absolute value is the distance from zero.</>,
            accept: m1.exercises[3].accept,
            target: m1.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>Work out <F>(√5)² − √36</F></>,
            hint: <>Squaring a root undoes the root, and the root of <F>36</F> is a whole number.</>,
            answer: <><F>(√5)² = 5</F> and <F>√36 = 6</F>, so the result is <F>5 − 6 = −1</F>.</>,
            accept: m1.exercises[4].accept,
            target: m1.exercises[4].target,
        },
    ],
    examIncluded: m1.examIncluded,
    examLead: <>Unit one is on the grade 9 official exam list according to the last published official list.</>,
};
