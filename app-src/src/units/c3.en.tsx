import React from 'react';
import { F, Lesson } from '../lesson';
import { c3Figures } from './c3-figures';
import { c3 } from './c3';

/* English version of chemistry unit 3. The Arabic original is c3.tsx; the French version is c3.fr.tsx. */

export const c3en: Lesson = {
    title: 'The chemical bond',
    fact: 'Chemistry · Unit 3 · Chemical bond',
    intro:
        'This unit presents the ionic bond and the covalent bond, and how ions and chemical formulas form. It ends with five exercises checked instantly.',
    figures: c3Figures,
    explain: [
        'Atoms bond to complete their outer shell and become more stable; the chemical bond is the force that pulls them together.',
        <>In an ionic bond, electrons pass from a metal to a non-metal, forming a positive ion and a negative ion that attract each other electrically, as in <F>NaCl</F>.</>,
        <>In a covalent bond, two non-metal atoms share electrons instead of exchanging them, as in <F>H2O</F> and <F>CO2</F>.</>,
        <>The chemical formula is written so that the charges add up to zero, which gives the formula <F>MgCl2</F>.</>,
        'Ionic compounds conduct electricity in solution or when molten, because their ions are free to move; covalent compounds generally do not conduct.',
    ],
    terms: [
        { name: 'The chemical bond', def: 'A force that attracts two atoms or two ions and forms a stable set.' },
        { name: 'The ionic bond', def: 'An electrical attraction between a positive ion and a negative ion after a transfer of electrons.' },
        { name: 'The positive ion', def: 'An atom that has lost electrons and so carries a positive charge.' },
        { name: 'The negative ion', def: 'An atom that has gained electrons and so carries a negative charge.' },
        { name: 'The covalent bond', def: 'A bond formed by sharing electrons between two non-metal atoms.' },
        { name: 'Shared electrons', def: 'The electrons two atoms share in a covalent bond.' },
        { name: 'The chemical formula', def: 'A symbolic way of writing the kind and number of atoms in a compound.' },
    ],
    mistake: {
        wrong: (
            <>
                Writing the formula without balancing the charges, such as <F>MgCl</F>, confusing ionic and covalent bonds by taking water for an ionic compound, or saying a covalent bond is a transfer of electrons.
            </>
        ),
        fix: (
            <>
                In an ionic compound the charges are balanced: <F>Mg²⁺</F> with two <F>Cl⁻</F> ions gives <F>MgCl2</F>. In a covalent bond the electron is shared, not transferred, and water <F>H2O</F> is a covalent compound.
            </>
        ),
    },
    rules: [
        'Atoms bond to complete their outer shell: eight electrons for non-metals, two for hydrogen.',
        'In an ionic bond, electrons pass from a metal atom to a non-metal atom, forming two ions that attract each other.',
        <>In sodium chloride, <F>Na</F> loses an electron and becomes <F>Na⁺</F>, while <F>Cl</F> gains one and becomes <F>Cl⁻</F>; the attraction between them is the bond.</>,
        <>In a covalent bond, two non-metal atoms share electrons, as in <F>H2O</F> and <F>CO2</F>.</>,
        'The formula of an ionic compound is written so that the charges add up to zero.',
        'Ionic compounds conduct electricity in solution or molten, covalent compounds generally do not.',
    ],
    example: {
        prompt: (
            <>
                A magnesium atom <F>(Z = 12)</F> and a chlorine atom <F>(Z = 17)</F>. Which ion does each form, and what is the formula of the compound produced?
            </>
        ),
        steps: [
            <>Magnesium arrangement <F>K2 L8 M2</F>: it loses the two electrons of its outer shell and becomes <F>Mg²⁺</F>.</>,
            <>Chlorine arrangement <F>K2 L8 M7</F>: it needs one electron to complete its shell, so it becomes <F>Cl⁻</F>.</>,
            'The magnesium ion carries two positive charges and the chloride ion one negative charge.',
            'For balance, one chloride ion is needed for each positive charge, so two chloride ions for one magnesium ion.',
            <>Formula: <F>MgCl2</F>, and the charges add up to <F>(+2) + 2 × (−1) = 0</F>.</>,
            <>Check the counts: one magnesium atom and two chlorine atoms, and two electrons pass from the magnesium to the two chlorine atoms, one to each.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>An atom of atomic number <F>Z = 11</F> has lost one electron. What is the charge of the ion formed? Write the charge with its sign.</>,
            hint: <>Losing an electron gives a positive charge of one electron.</>,
            answer: <>The charge is <F>+1</F>, because the atom lost one negatively charged electron.</>,
            accept: c3.exercises[0].accept,
        },
        {
            n: 2,
            prompt: <>An atom of atomic number <F>Z = 17</F> has gained one electron. What is the charge of the ion formed? Write the charge with its sign.</>,
            hint: <>Gaining an electron gives a negative charge of one electron.</>,
            answer: <>The charge is <F>−1</F>, because the atom gained one electron.</>,
            accept: c3.exercises[1].accept,
        },
        {
            n: 3,
            prompt: <>What is the formula of the compound formed from the ion <F>Mg²⁺</F> and the ion <F>Cl⁻</F>?</>,
            hint: <>Make the charges add up to zero.</>,
            answer: (
                <>
                    Two <F>Cl⁻</F> ions for one <F>Mg²⁺</F>, so the formula is <F>MgCl2</F>.
                </>
            ),
            accept: c3.exercises[2].accept,
        },
        {
            n: 4,
            prompt: <>How many electrons does each hydrogen share in the molecule <F>H2</F> to complete its shell, which holds two?</>,
            hint: <>Each hydrogen atom has one electron.</>,
            answer: <>Each hydrogen shares one electron, so each ends up with two in common.</>,
            accept: c3.exercises[3].accept,
            target: c3.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>What is the bond in the water molecule <F>H2O</F>: ionic or covalent?</>,
            hint: <>Water is made of two non-metals that share electrons.</>,
            answer: <>The bond is covalent, because oxygen and hydrogen are two non-metals that share electrons.</>,
            accept: [...c3.exercises[4].accept, 'covalent', 'the covalent'],
        },
    ],
    examIncluded: c3.examIncluded,
    examLead: <>The third unit is on the grade 9 examination list according to the last published official list.</>,
    caveat: <>The sections of this unit come from the chemistry document, with the suspended parts it names left out.</>,
};
