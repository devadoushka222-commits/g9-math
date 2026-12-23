import React from 'react';
import { F, Lesson } from '../lesson';
import { c2Figures } from './c2-figures';
import { c2 } from './c2';

/* English version of chemistry unit 2. The Arabic original is c2.tsx; the French version is c2.fr.tsx. */

export const c2en: Lesson = {
    title: 'Electron arrangement and the periodic table',
    fact: 'Chemistry · Unit 2 · Electron arrangement and the periodic table',
    intro:
        'This unit presents how electrons fill the shells, the outer electrons, and how the arrangement relates to a place in the periodic table. It ends with five exercises checked instantly.',
    figures: c2Figures,
    explain: [
        'Electrons are arranged around the nucleus in shells: shell K holds two, shell L holds eight, and shell M holds eight at this stage.',
        <>We fill the shell nearest the nucleus first, then the next one, and we do not open a new shell before the previous one is full.</>,
        <>The outer shell is the last occupied shell, and its electrons are the ones that decide the chemical behaviour of the atom.</>,
        <>In the periodic table, the number of occupied shells fixes the period, and the number of outer electrons fixes the column.</>,
        'Elements in the same column behave alike because they have the same number of outer electrons; a noble gas has a full outer shell and is therefore unreactive.',
    ],
    terms: [
        { name: 'The electron shell', def: 'A level occupied by electrons around the nucleus, called K, L and then M.' },
        { name: 'The outer shell', def: 'The last occupied shell of the atom; it determines the chemical behaviour.' },
        { name: 'Outer electrons', def: 'The electrons of the outer shell, also called valence electrons.' },
        { name: 'The period', def: 'A horizontal row of the periodic table, gathering the elements with the same number of occupied shells.' },
        { name: 'The column', def: 'A vertical family of the periodic table, gathering the elements with the same number of outer electrons.' },
        { name: 'The noble gas', def: 'An element whose outer shell is full and which therefore does not react easily.' },
        { name: 'The modern periodic table', def: 'A table that orders the elements by increasing atomic number and by electron arrangement.' },
    ],
    mistake: {
        wrong: (
            <>
                Filling the outer shell before the inner ones, taking the total number of electrons for the column number, or confusing period and column by reading the number of shells as a column.
            </>
        ),
        fix: (
            <>
                Shells are filled from the inside out, <F>K</F> then <F>L</F> then <F>M</F>; the period number is the number of occupied shells, and the column is read from the number of outer electrons as in the table: one electron for the first column, seven for the seventeenth.
            </>
        ),
    },
    rules: [
        <>Electrons fill shells: shell <F>K</F> holds two, shell <F>L</F> eight, and shell <F>M</F> eight.</>,
        <>Fill <F>K</F> first, then <F>L</F>, then <F>M</F>, and do not open a new shell before the previous one is full.</>,
        'The number of electrons in the outer shell fixes the column in the periodic table.',
        'The number of occupied shells fixes the period in the periodic table.',
        'Elements in the same column have the same number of outer electrons, which is why their chemical properties are alike.',
        <>A noble gas has a full outer shell and is chemically unreactive, like neon with the arrangement <F>K2 L8</F>.</>,
    ],
    example: {
        prompt: (
            <>
                Write the electron arrangement of sodium <F>(Z = 11)</F>, chlorine <F>(Z = 17)</F> and magnesium <F>(Z = 12)</F>, then give the period and the column of each.
            </>
        ),
        steps: [
            <>Sodium <F>Z = 11</F>: fill <F>K</F> with two electrons, then <F>L</F> with eight, leaving one electron in <F>M</F>: arrangement <F>K2 L8 M1</F>.</>,
            'Three occupied shells, so sodium sits in the third period; one outer electron, so in the first column.',
            <>Chlorine <F>Z = 17</F>: <F>K2 L8 M7</F>, so three occupied shells, third period, and seven outer electrons, so the seventeenth column.</>,
            <>Magnesium <F>Z = 12</F>: <F>K2 L8 M2</F>, so the third period and the second column.</>,
            <>Check the sums: <F>2 + 8 + 1 = 11</F>, <F>2 + 8 + 7 = 17</F> and <F>2 + 8 + 2 = 12</F>, the atomic number in each case.</>,
            <>Neon <F>Z = 10</F> has the arrangement <F>K2 L8</F>: its outer shell is full, so it is an unreactive noble gas.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>An atom has atomic number <F>Z = 11</F>. How many electrons are in its outer shell?</>,
            hint: <>Put <F>2</F> in <F>K</F>, <F>8</F> in <F>L</F>, and the rest in <F>M</F>.</>,
            answer: (
                <>
                    Arrangement <F>K2 L8 M1</F>: one electron in the outer shell.
                </>
            ),
            accept: c2.exercises[0].accept,
            target: c2.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>An atom has atomic number <F>Z = 17</F>. How many occupied shells does it have?</>,
            hint: <>Spread the <F>17</F> electrons over the shells.</>,
            answer: (
                <>
                    Arrangement <F>K2 L8 M7</F>: three occupied shells.
                </>
            ),
            accept: c2.exercises[1].accept,
            target: c2.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>An atom has atomic number <F>Z = 12</F>. How many outer electrons does it have?</>,
            hint: <>Arrangement <F>K2 L8</F>, then the rest in <F>M</F>.</>,
            answer: (
                <>
                    <F>12</F> electrons: <F>K2 L8 M2</F>, so two electrons in the outer shell.
                </>
            ),
            accept: c2.exercises[2].accept,
            target: c2.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>An element has the electron arrangement <F>K2 L8</F>. Which period is it in?</>,
            hint: <>The number of occupied shells is the period number.</>,
            answer: <>Two occupied shells, so the element is in the second period; it is neon.</>,
            accept: [...c2.exercises[3].accept, 'second', 'second period', '2nd'],
        },
        {
            n: 5,
            prompt: <>Which of the two elements is chemically unreactive: the one with atomic number <F>10</F> or the one with atomic number <F>11</F>? Write only the atomic number.</>,
            hint: <>The unreactive element has a full outer shell.</>,
            answer: (
                <>
                    Element <F>10</F> has the arrangement <F>K2 L8</F>: its shell is full, so it is unreactive. Element <F>11</F> has a single outer electron.
                </>
            ),
            accept: c2.exercises[4].accept,
            target: c2.exercises[4].target,
        },
    ],
    examIncluded: c2.examIncluded,
    examLead: <>The second unit is on the grade 9 examination list according to the last published official list.</>,
    caveat: <>The sections of this unit come from the chemistry document, with the suspended parts it names left out.</>,
};
