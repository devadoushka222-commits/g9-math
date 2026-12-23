import React from 'react';
import { F, Lesson } from '../lesson';
import { c1Figures } from './c1-figures';
import { c1 } from './c1';

/* English version of chemistry unit 1. The Arabic original is c1.tsx; the French version is c1.fr.tsx. */

export const c1en: Lesson = {
    title: 'The structure of the atom',
    fact: 'Chemistry · Unit 1 · Structure of the atom',
    intro:
        'This unit presents the parts of the atom, the atomic number and the mass number, isotopes and the ion. It ends with five exercises checked instantly.',
    figures: c1Figures,
    explain: [
        'The atom is the smallest part of an element that keeps its properties; it is made of a central nucleus with electrons moving around it.',
        <>The nucleus holds the positive protons and the neutral neutrons and carries almost all the mass of the atom; electrons carry a negative charge and a very small mass.</>,
        <>The atomic number <F>Z</F> is the number of protons and it defines the element; the mass number <F>A</F> counts the protons and neutrons together.</>,
        <>The atom is electrically neutral: its number of electrons equals <F>Z</F>, and its number of neutrons is <F>A − Z</F>.</>,
        'Isotopes are atoms of the same element that differ in their number of neutrons, and an ion is an atom that has lost or gained electrons and so becomes positive or negative.',
    ],
    terms: [
        { name: 'The atom', def: 'The smallest part of an element that keeps its properties; it consists of a nucleus and electrons.' },
        { name: 'The nucleus', def: 'The centre of the atom; it holds the protons and neutrons and almost all of its mass.' },
        { name: 'The proton', def: 'A particle of the nucleus with a positive charge and a mass close to one atomic mass unit.' },
        { name: 'The neutron', def: 'A particle of the nucleus with no charge and a mass close to that of the proton.' },
        { name: 'The electron', def: 'A particle with a negative charge moving around the nucleus; its mass is very small.' },
        { name: 'The atomic number', sym: 'Z', def: 'The number of protons in the nucleus; it is what defines the element.' },
        { name: 'The mass number', sym: 'A', def: 'The number of protons and neutrons together in the nucleus.' },
    ],
    mistake: {
        wrong: (
            <>
                Confusing the atomic number with the mass number and working out electrons from <F>A</F>, taking the neutrons to be <F>Z</F>, or thinking an ion changes its number of protons.
            </>
        ),
        fix: (
            <>
                The atomic number <F>Z</F> is the number of protons, and also the number of electrons in the neutral atom; the mass number <F>A</F> counts protons and neutrons, so the neutrons are <F>A − Z</F>. An ion differs only in its electrons.
            </>
        ),
    },
    rules: [
        <>The atom is electrically neutral: its number of electrons equals its number of protons, that is <F>Z</F>.</>,
        <>The atomic number <F>Z</F> is the number of protons, and it fixes the identity of the element.</>,
        <>The mass number <F>A</F> equals the number of protons plus the number of neutrons.</>,
        <>The number of neutrons is <F>A − Z</F>.</>,
        <>Isotopes are atoms of the same element: they share <F>Z</F> and differ in their number of neutrons, and so in <F>A</F>.</>,
        <>An ion forms by losing or gaining electrons, and the number of protons does not change: the ion is positive if the atom loses electrons and negative if it gains them.</>,
    ],
    example: {
        prompt: (
            <>
                A sodium atom has atomic number <F>Z = 11</F> and mass number <F>A = 23</F>. How many protons, neutrons and electrons does it have? How many electrons does the ion <F>Na⁺</F> have? Then a chlorine atom <F>Z = 17</F> and <F>A = 35</F>: how many neutrons, and how many electrons in <F>Cl⁻</F>?
            </>
        ),
        steps: [
            <>The number of protons equals the atomic number: <F>11</F> protons.</>,
            <>Number of neutrons: <F>A − Z = 23 − 11 = 12</F> neutrons.</>,
            <>The atom is neutral, so its number of electrons equals the number of protons: <F>11</F> electrons.</>,
            <>The <F>Na⁺</F> ion comes from losing one electron, so it has <F>10</F> electrons.</>,
            <>For the chlorine atom: <F>35 − 17 = 18</F> neutrons.</>,
            <>And <F>Cl⁻</F> comes from gaining one electron: it has <F>17 + 1 = 18</F> electrons.</>,
            <>Check: <F>11 + 12 = 23</F> and <F>17 + 18 = 35</F>, the mass number in both cases.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>An atom has atomic number <F>Z = 11</F> and mass number <F>A = 23</F>. How many neutrons does it have?</>,
            hint: <><F>A − Z</F></>,
            answer: (
                <>
                    <F>23 − 11 = 12</F> neutrons.
                </>
            ),
            accept: c1.exercises[0].accept,
            target: c1.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>An atom has atomic number <F>Z = 17</F>. How many electrons does it have?</>,
            hint: <>The atom is electrically neutral.</>,
            answer: <>The number of electrons equals the number of protons, so <F>17</F> electrons.</>,
            accept: c1.exercises[1].accept,
            target: c1.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>An atom has atomic number <F>Z = 6</F> and mass number <F>A = 14</F>. How many neutrons does it have?</>,
            hint: <><F>A − Z</F></>,
            answer: (
                <>
                    <F>14 − 6 = 8</F> neutrons.
                </>
            ),
            accept: c1.exercises[2].accept,
            target: c1.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>An ion comes from an atom of atomic number <F>Z = 11</F> that has lost one electron. How many electrons does the ion have?</>,
            hint: <>Losing removes electrons and leaves the protons unchanged.</>,
            answer: (
                <>
                    The atom has <F>11</F> electrons; losing one leaves the ion with <F>10</F>.
                </>
            ),
            accept: c1.exercises[3].accept,
            target: c1.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>Two atoms of the same element have mass numbers <F>12</F> and <F>14</F>, with the same atomic number <F>6</F>. Are they isotopes?</>,
            hint: <>Isotopes share <F>Z</F> and differ in <F>A</F>.</>,
            answer: <>Yes, they are isotopes: the same atomic number <F>6</F>, and different numbers of neutrons, <F>6</F> and <F>8</F>.</>,
            accept: [...c1.exercises[4].accept, 'yes', 'they are isotopes', 'isotopes'],
        },
    ],
    examIncluded: c1.examIncluded,
    examLead: <>The first unit is on the grade 9 examination list according to the last published official list.</>,
    caveat: <>The sections of this unit come from the chemistry document, with the suspended parts it names left out.</>,
};
