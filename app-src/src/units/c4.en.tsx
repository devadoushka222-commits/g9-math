import React from 'react';
import { F, Lesson } from '../lesson';
import { c4Figures } from './c4-figures';
import { c4 } from './c4';

/* English version of chemistry unit 4. The Arabic original is c4.tsx; the French version is c4.fr.tsx. */

export const c4en: Lesson = {
    title: 'Electrochemistry',
    fact: 'Chemistry · Unit 4 · Electrochemistry',
    intro:
        'This unit presents oxidation and reduction, the anode and cathode of a galvanic cell, the movement of electrons and the job of the salt bridge. It ends with five exercises checked instantly.',
    figures: c4Figures,
    explain: [
        'Oxidation is a loss of electrons and reduction a gain of electrons; both happen together in the same reaction.',
        <>In a galvanic cell the reaction happens by itself and produces an electric current: the anode is the electrode of oxidation and the cathode the electrode of reduction.</>,
        <>In the zinc-copper cell, zinc is oxidised at the anode <F>Zn → Zn²⁺ + 2e⁻</F>, and copper ions are reduced at the cathode <F>Cu²⁺ + 2e⁻ → Cu</F>.</>,
        <>Electrons travel in the outer circuit from the zinc to the copper, which is what drives the current; the conventional current runs the other way.</>,
        'The salt bridge carries ions between the two solutions to keep the charges balanced, so the reaction keeps going.',
    ],
    terms: [
        { name: 'Oxidation', def: 'The loss of electrons by an atom, an ion or a molecule.' },
        { name: 'Reduction', def: 'The gain of electrons by an atom, an ion or a molecule.' },
        { name: 'The anode', def: 'The electrode where oxidation happens, and which therefore loses electrons.' },
        { name: 'The cathode', def: 'The electrode where reduction happens, and which therefore gains electrons.' },
        { name: 'The cell', def: 'A setup that turns chemical energy into electrical energy through a spontaneous redox reaction.' },
        { name: 'The salt bridge', def: 'A tube joining the two solutions of the cell and letting ions pass to keep the charges balanced.' },
        { name: 'The outer circuit', def: 'The wire joining the two electrodes, where electrons pass from the anode to the cathode.' },
    ],
    mistake: {
        wrong: (
            <>
                Thinking the anode is always the positive electrode, that electrons go from the cathode to the anode, or confusing oxidation with reduction by calling oxidation a gain of electrons.
            </>
        ),
        fix: (
            <>
                The anode is the electrode of oxidation, where electrons are lost, and the cathode the electrode of reduction, where they are gained: these names describe the reaction, not the charge. Electrons pass from the anode to the cathode in the outer circuit.
            </>
        ),
    },
    rules: [
        'Oxidation is a loss of electrons and reduction a gain of electrons; one does not happen without the other.',
        'In a cell the reaction happens by itself and supplies a direct current for as long as it lasts.',
        'The anode is the electrode of oxidation and the cathode the electrode of reduction; these names follow the reaction, not the charge.',
        <>
            In the zinc-copper cell, zinc is oxidised at the anode:
            <span className="app-case"><span className="app-case-code">Zn → Zn²⁺ + 2e⁻</span><span className="app-case-text">oxidation of zinc, at the anode.</span></span>
            <span className="app-case"><span className="app-case-code">Cu²⁺ + 2e⁻ → Cu</span><span className="app-case-text">reduction of copper ions, at the cathode.</span></span>
        </>,
        'Electrons pass in the outer circuit from the anode (zinc) to the cathode (copper), while the conventional current runs the opposite way.',
        'The salt bridge lets ions pass between the two solutions: it keeps the charges balanced and the reaction continues.',
    ],
    example: {
        prompt: (
            <>
                In a cell whose first electrode is zinc <F>(Zn)</F> and second is copper <F>(Cu)</F>, the solutions holding the ions <F>Zn²⁺</F> and <F>Cu²⁺</F>. Which electrode is oxidised, where does reduction happen, which way do the electrons travel, and what is seen on the electrodes?
            </>
        ),
        steps: [
            'Zinc is chemically more active than copper: it is the one that loses electrons, and so the one that is oxidised.',
            <>The zinc electrode is therefore the anode, with the reaction <F>Zn → Zn²⁺ + 2e⁻</F>.</>,
            <>The copper electrode is the cathode, with the reduction <F>Cu²⁺ + 2e⁻ → Cu</F>.</>,
            'Electrons travel in the outer circuit from the zinc to the copper, and a current flows in the circuit.',
            'The zinc plate wears away as its atoms pass into the solution as ions, and copper is deposited on the copper plate.',
            'The salt bridge carries ions to make up for the charge build-up: both solutions stay balanced and the reaction continues.',
            'Check the balance: two electrons are lost at the zinc and gained at the copper, the same number at each electrode.',
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>In the zinc-copper cell, which electrode is oxidised?</>,
            hint: <>The more active metal is the one that loses electrons.</>,
            answer: <>The zinc electrode, which is the anode, because zinc loses electrons and becomes <F>Zn²⁺</F>.</>,
            accept: [...c4.exercises[0].accept, 'zinc', 'the zinc', 'anode', 'the anode'],
        },
        {
            n: 2,
            prompt: <>How many electrons does a zinc atom lose when it is oxidised to <F>Zn²⁺</F>?</>,
            hint: <>Compare the charge of the atom with that of the ion.</>,
            answer: (
                <>
                    The ion carries a charge of <F>+2</F>: the zinc atom loses two electrons, <F>Zn → Zn²⁺ + 2e⁻</F>.
                </>
            ),
            accept: c4.exercises[1].accept,
            target: c4.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>Where does reduction happen in a cell: at the anode or at the cathode?</>,
            hint: <>Reduction is a gain of electrons, and the electrons arrive at the cathode.</>,
            answer: <>At the cathode, where copper ions gain the electrons and deposit as copper metal.</>,
            accept: [...c4.exercises[2].accept, 'cathode', 'the cathode', 'at the cathode'],
        },
        {
            n: 4,
            prompt: <>Which way do electrons travel in the outer circuit: from zinc to copper, or from copper to zinc?</>,
            hint: <>Electrons leave through the electrode of oxidation.</>,
            answer: <>From zinc (the anode) to copper (the cathode).</>,
            accept: [...c4.exercises[3].accept, 'from zinc to copper', 'zinc to copper'],
        },
        {
            n: 5,
            prompt: <>Oxidation: is it a loss of electrons or a gain of electrons?</>,
            hint: <>Recall the zinc reaction <F>Zn → Zn²⁺ + 2e⁻</F>.</>,
            answer: <>Oxidation is a loss of electrons, and reduction a gain of electrons.</>,
            accept: [...c4.exercises[4].accept, 'loss', 'a loss', 'loss of electrons'],
        },
    ],
    examIncluded: c4.examIncluded,
    examLead: <>The fourth unit is on the grade 9 examination list according to the last published official list.</>,
    caveat: <>The sections of this unit come from the chemistry document, with the suspended parts it names left out.</>,
};
