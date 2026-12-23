import React from 'react';
import { F, Lesson } from '../lesson';
import { m2Figures } from './m2-figures';
import { m2 } from './m2';

/* English version of unit 2. Arabic original: m2.tsx. French version: m2.fr.tsx.
   Accepted answers come from the Arabic exercise so the three languages agree. */

export const m2en: Lesson = {
    title: 'Algebraic expressions',
    fact: 'Mathematics · Unit 2 · Algebraic expressions',
    intro:
        'This unit covers polynomials and their parts, operations on polynomials, numerical value and roots, then fractional expressions and the equation (ax+b)/(cx+d)=0. It ends with five exercises checked instantly.',
    figures: m2Figures,
    explain: [
        'A polynomial is a sum of terms, each term a number multiplied by the unknown raised to a whole-number power.',
        'Its degree is the highest power whose coefficient is not zero; if the top term disappears after simplifying, the degree drops.',
        'You add and subtract like terms only, and you expand with the three special identities.',
        'The numerical value is the result of substituting a number, and a root is a number that makes the polynomial zero.',
        'A fractional expression is defined when its denominator is not zero, and a fraction is zero when its numerator is zero.',
    ],
    terms: [
        { name: 'Polynomial', def: <>A sum of terms of the form <F>a·xⁿ</F>, where <F>a</F> is a real number and <F>n</F> a natural number.</> },
        { name: 'Degree of a polynomial', def: <>The highest power of the unknown whose coefficient is not zero. For example, the degree of <F>4x² − x − 4</F> is 2.</> },
        { name: 'Coefficient', def: <>The number multiplying the unknown in a term. In <F>3x²</F> the coefficient is 3.</> },
        { name: 'Constant term', def: <>The term that contains no unknown. In <F>2x² − 3x + 1</F> the constant term is 1.</> },
        { name: 'Numerical value', def: <>The result you get when you replace the unknown with a given number. We write <F>P(2)</F> for the value of <F>P</F> at <F>x = 2</F>.</> },
        { name: 'Root of a polynomial', def: <>The number <F>a</F> for which <F>P(a) = 0</F>.</> },
        {
            name: 'Fractional expression and its domain',
            def: <>An expression whose numerator and denominator are polynomials. It is defined for every value of the unknown that does not make the denominator zero.</>,
        },
    ],
    mistake: {
        wrong: (
            <>
                Getting the sign wrong with a negative number: a student works out <F>(−2)²</F> as <F>−4</F>, or forgets to flip the signs in a subtraction.
            </>
        ),
        fix: (
            <>
                Put the negative number in brackets: <F>(−2)² = 4</F> and <F>−2² = −4</F>. In a subtraction, flip the sign of every term
                after the minus sign before you add.
            </>
        ),
    },
    rules: [
        <>
            A polynomial is a sum of terms of the form <F>a·xⁿ</F>. Its degree is the highest power of the unknown whose coefficient is not zero.
        </>,
        'To add or subtract two polynomials, group like terms only: same power, add the coefficients and keep the power.',
        <>
            To expand a product, multiply each term by every term of the other factor. Use the special identities:
            <span className="app-formula"><F ltr>(a + b)² = a² + 2ab + b²</F></span>
            <span className="app-formula"><F ltr>(a − b)² = a² − 2ab + b²</F></span>
            <span className="app-formula"><F ltr>(a + b)(a − b) = a² − b²</F></span>
        </>,
        <>To find a numerical value, replace the unknown with the number, watching the sign of a negative number: <F>(−2)²</F> is 4, while <F>−2²</F> is −4.</>,
        <>
            The number <F>a</F> is a root of the polynomial <F>P</F> if and only if <F>P(a) = 0</F>.
        </>,
        <>
            A fractional expression is defined when its denominator is not zero. The equation <F>(ax+b)/(cx+d) = 0</F> is equivalent to <F>ax+b = 0</F> provided <F>cx+d ≠ 0</F>, so any solution that makes the denominator zero is rejected.
        </>,
    ],
    example: {
        prompt: (
            <>
                Let <F>A(x) = (x+3)(x−2) − (x−1)²</F>. Expand and simplify <F>A(x)</F>, then work out <F>A(0)</F> and <F>A(5)</F>, then solve <F>A(x) = 0</F>.
            </>
        ),
        steps: [
            <>Expand the first product: <F>(x+3)(x−2) = x² − 2x + 3x − 6 = x² + x − 6</F>.</>,
            <>Expand the square: <F>(x−1)² = x² − 2x + 1</F>, because <F>(a−b)² = a² − 2ab + b²</F>.</>,
            <>Subtract, watching the brackets: <F>A(x) = x² + x − 6 − x² + 2x − 1</F>. The last two terms change sign.</>,
            <>Simplify: <F>A(x) = 3x − 7</F>. The <F>x²</F> terms cancel, so the degree of <F>A</F> is 1, not 2.</>,
            <>Numerical values: <F>A(0) = −7</F>, and <F>A(5) = 15 − 7 = 8</F>.</>,
            <>Solve <F>A(x) = 0</F>: that is <F>3x − 7 = 0</F>, so <F>x = 7/3</F>. This number is the root of <F>A</F>.</>,
            <>
                Fractional expression: <F>B(x) = (2x−6)/(x−4)</F> is defined for <F>x ≠ 4</F>. And <F>B(x) = 0</F> means <F>2x − 6 = 0</F>, so <F>x = 3</F>, which is accepted because <F>3 ≠ 4</F>.
            </>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <><F>P(x) = (x²−1)(x+4) − x³</F>. What is the degree of this polynomial?</>,
            hint: <>Expand the product first, then subtract. Watch what happens to the <F>x³</F> term.</>,
            answer: <><F>(x²−1)(x+4) = x³ + 4x² − x − 4</F>. Subtracting gives <F>P(x) = 4x² − x − 4</F>, so the <F>x³</F> term is gone and the degree of <F>P</F> is 2.</>,
            accept: m2.exercises[0].accept,
            target: m2.exercises[0].target,
        },
        {
            n: 2,
            prompt: <><F>P(x) = 2x² − 3x + 1</F>. Work out the numerical value <F>P(−2)</F>.</>,
            hint: <>Substitute <F>x = −2</F>, keeping the number in brackets, because <F>(−2)² = 4</F> and not <F>−4</F>.</>,
            answer: <><F>P(−2) = 2(4) − 3(−2) + 1 = 8 + 6 + 1 = 15</F>, so the numerical value is 15.</>,
            accept: m2.exercises[1].accept,
            target: m2.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>One root of the polynomial <F>P(x) = x² − 5x + 6</F> is <F>2</F>. What is the other root?</>,
            hint: <>Check: <F>P(2) = 4 − 10 + 6 = 0</F>. Look for a number whose sum with <F>2</F> is <F>5</F> and whose product is <F>6</F>.</>,
            answer: <><F>P(x) = (x−2)(x−3)</F>, so the other root is <F>3</F>. Check: <F>P(3) = 9 − 15 + 6 = 0</F>, so the root is right.</>,
            accept: m2.exercises[2].accept,
            target: m2.exercises[2].target,
        },
        {
            n: 4,
            prompt: <><F>(2x−8)/(x−1) = 0</F>. Solve this equation.</>,
            hint: <>A fraction is zero when its numerator is zero, as long as the denominator is not zero.</>,
            answer: <><F>2x − 8 = 0</F>, so <F>x = 4</F>. Check the denominator: <F>4 − 1 = 3 ≠ 0</F>, so the solution is accepted.</>,
            accept: m2.exercises[3].accept,
            target: m2.exercises[3].target,
        },
        {
            n: 5,
            prompt: <><F>(x+4)² − (x−1)(x+2)</F>. Expand this expression, then simplify it.</>,
            hint: <>Use <F>(a+b)² = a² + 2ab + b²</F> for the first term, expand the second, then subtract and flip the signs.</>,
            answer: (
                <>
                    <F>(x+4)² = x² + 8x + 16</F>, and <F>(x−1)(x+2) = x² + x − 2</F>. Subtracting gives <F>x² + 8x + 16 − x² − x + 2 = 7x + 18</F>, a first-degree expression.
                </>
            ),
            accept: m2.exercises[4].accept,
            target: m2.exercises[4].target,
            closeMessage: <>The <F>x²</F> terms cancel. Collect the like terms: <F>8x − x</F> and <F>16 + 2</F>.</>,
        },
    ],
    examIncluded: m2.examIncluded,
    examLead: <>Unit two is on the grade 9 official exam list according to the last published official list.</>,
};
