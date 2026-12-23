import React from 'react';
import { F, Lesson } from '../lesson';
import { c5Figures } from './c5-figures';
import { c5 } from './c5';

/* English version of chemistry unit 5. The Arabic original is c5.tsx; the French version is c5.fr.tsx. */

export const c5en: Lesson = {
    title: 'Organic chemistry: aliphatic hydrocarbons',
    fact: 'Chemistry · Unit 5 · Aliphatic hydrocarbons',
    intro:
        'This unit presents the hydrocarbon and the carbon chain, the alkanes, alkenes and alkynes with their general formulas, and their combustion. It ends with five exercises checked instantly.',
    figures: c5Figures,
    explain: [
        'A hydrocarbon is an organic compound made only of carbon and hydrogen, and carbon is tetravalent: it forms four bonds.',
        'The chain of an aliphatic hydrocarbon is open, not cyclic, and the compounds are named after the number of carbon atoms they hold.',
        <>An alkane is a saturated hydrocarbon whose bonds are all single, with the general formula <F>CnH2n+2</F>.</>,
        <>An alkene holds a double bond <F>C=C</F> and has the formula <F>CnH2n</F>; an alkyne holds a triple bond <F>C≡C</F> and has the formula <F>CnH2n−2</F>.</>,
        <>Complete combustion gives <F>CO2</F> and <F>H2O</F>; incomplete combustion gives carbon monoxide <F>CO</F> and soot.</>,
    ],
    terms: [
        { name: 'Hydrocarbon', def: 'An organic compound made only of the elements carbon and hydrogen.' },
        { name: 'Aliphatic', def: 'Said of a hydrocarbon whose chain is open, and so not cyclic.' },
        { name: 'Alkane', def: <>A saturated hydrocarbon with the general formula <F>CnH2n+2</F>, in which every carbon bond is single.</> },
        { name: 'Alkene', def: <>An unsaturated hydrocarbon holding a double bond <F>C=C</F>, with the general formula <F>CnH2n</F>.</> },
        { name: 'Alkyne', def: <>An unsaturated hydrocarbon holding a triple bond <F>C≡C</F>, with the general formula <F>CnH2n−2</F>.</> },
        { name: 'Saturated and unsaturated', def: 'A saturated compound has only single bonds; an unsaturated one has at least one double or triple bond.' },
        { name: 'Combustion', def: 'The reaction of the hydrocarbon with oxygen; it gives carbon dioxide and water when complete.' },
    ],
    mistake: {
        wrong: (
            <>
                Thinking an alkene is saturated, writing the formula of an alkyne as <F>CnH2n</F>, or balancing a combustion without counting the oxygen atoms in the products, for instance writing <F>C3H8 + 4 O2</F>.
            </>
        ),
        fix: (
            <>
                An alkane is saturated, with formula <F>CnH2n+2</F>, and an alkyne is unsaturated, with formula <F>CnH2n−2</F>. To balance, count the oxygen in the products: <F>C3H8 + 5 O2 → 3 CO2 + 4 H2O</F>.
            </>
        ),
    },
    rules: [
        'A hydrocarbon is made only of carbon and hydrogen, and tetravalent carbon forms four bonds.',
        <>The general formula of an alkane is <F>CnH2n+2</F>: methane <F>CH4</F>, then ethane <F>C2H6</F>, propane <F>C3H8</F> and butane <F>C4H10</F>.</>,
        <>The general formula of an alkene is <F>CnH2n</F>; the first is ethylene <F>C2H4</F>, with a double bond.</>,
        <>The general formula of an alkyne is <F>CnH2n−2</F>; the first is acetylene <F>C2H2</F>, with a triple bond.</>,
        <>Complete combustion gives <F>CO2</F> and <F>H2O</F> and needs enough oxygen; incomplete combustion gives carbon monoxide <F>CO</F> and soot.</>,
        <>To balance the combustion of an alkane: <F>CnH2n+2 + (3n+1)/2 O2 → n CO2 + (n+1) H2O</F>.</>,
        'The number of hydrogen atoms in an alkane is twice the number of carbon atoms plus two.',
    ],
    example: {
        prompt: (
            <>
                Write the equation of the complete combustion of propane <F>C3H8</F> and give the number of molecules of oxygen, carbon dioxide and water needed.
            </>
        ),
        steps: [
            <>Write the formula: <F>C3H8</F>, with <F>3</F> carbon atoms and <F>8</F> hydrogen atoms.</>,
            <>Carbon gives carbon dioxide: <F>3 CO2</F>, because each carbon atom gives one <F>CO2</F> molecule.</>,
            <>Hydrogen gives water: <F>8 ÷ 2 = 4 H2O</F>, because each water molecule needs two hydrogen atoms.</>,
            <>Count the oxygen atoms in the products: <F>3 × 2 + 4 = 10</F> atoms.</>,
            <>So <F>10 ÷ 2 = 5</F> molecules of oxygen <F>O2</F> are needed.</>,
            <>The balanced equation: <F>C3H8 + 5 O2 → 3 CO2 + 4 H2O</F>.</>,
            <>Check: carbon <F>3 = 3</F>, hydrogen <F>8 = 8</F>, oxygen <F>10 = 10</F>: the equation is balanced.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>An alkane has <F>4</F> carbon atoms. How many hydrogen atoms does it have?</>,
            hint: <>Alkane formula: <F>CnH2n+2</F>.</>,
            answer: <><F>2n + 2 = 2 × 4 + 2 = 10</F>, so the formula is <F>C4H10</F>, butane.</>,
            accept: c5.exercises[0].accept,
            target: c5.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>An alkene has <F>3</F> carbon atoms. How many hydrogen atoms does it have?</>,
            hint: <>Alkene formula: <F>CnH2n</F>.</>,
            answer: <><F>2n = 2 × 3 = 6</F>, so the formula is <F>C3H6</F>.</>,
            accept: c5.exercises[1].accept,
            target: c5.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>How many molecules of oxygen <F>O2</F> are needed for the complete combustion of one molecule of methane <F>CH4</F>?</>,
            hint: <>Equation: <F>CH4 + 2 O2 → CO2 + 2 H2O</F>.</>,
            answer: <><F>CH4 + 2 O2 → CO2 + 2 H2O</F>: two molecules of oxygen are needed.</>,
            accept: c5.exercises[2].accept,
            target: c5.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>An alkane has <F>5</F> carbon atoms. How many hydrogen atoms does it have?</>,
            hint: <>Apply <F>2n + 2</F>.</>,
            answer: <><F>2 × 5 + 2 = 12</F>, so the formula is <F>C5H12</F>.</>,
            accept: c5.exercises[3].accept,
            target: c5.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>Complete combustion of one molecule of ethane <F>C2H6</F>: how many molecules of carbon dioxide <F>CO2</F> form?</>,
            hint: <>Each carbon atom gives one <F>CO2</F> molecule.</>,
            answer: <><F>C2H6 + 7/2 O2 → 2 CO2 + 3 H2O</F>: two molecules of <F>CO2</F> form.</>,
            accept: c5.exercises[4].accept,
            target: c5.exercises[4].target,
        },
    ],
    examIncluded: c5.examIncluded,
    examLead: <>The fifth unit is not on the grade 9 examination list according to the last published official list.</>,
    caveat: <>The sections of this unit come from the chemistry document, with the suspended parts it names left out.</>,
};
