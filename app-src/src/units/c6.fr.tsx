import React from 'react';
import { F, Lesson } from '../lesson';
import { c6Figures } from './c6-figures';
import { c6 } from './c6';

/* French version of chemistry unit 6. The Arabic original is c6.tsx; the English version is c6.en.tsx. */

export const c6fr: Lesson = {
    title: 'Chimie et environnement : les effets de la pollution',
    fact: 'Chimie · Unité 6 · Effets de la pollution',
    intro:
        'Cette unité présente les types de pollution et les principaux polluants, les pluies acides, l’effet de serre et la couche d’ozone, et les moyens de réduire la pollution. Elle se termine par cinq exercices corrigés aussitôt.',
    figures: c6Figures,
    explain: [
        'La pollution est l’introduction dans le milieu naturel de matières ou d’énergie qui en perturbent l’équilibre et nuisent aux êtres vivants ; elle peut être naturelle ou venir de l’activité humaine.',
        <>Les principaux polluants de l’air viennent de la combustion des combustibles fossiles : <F>CO2</F>, <F>CO</F>, les oxydes de soufre <F>SO2</F>, les oxydes d’azote <F>NOx</F> et des particules.</>,
        <><F>SO2</F> et <F>NOx</F> se combinent à la vapeur d’eau pour former des acides : la pluie tombe alors acide et abîme les plantes, les lacs et les bâtiments.</>,
        <>Les gaz à effet de serre comme <F>CO2</F> et le méthane renforcent l’effet de serre, et des gaz fabriqués comme les chlorofluorocarbures détruisent la couche d’ozone.</>,
        'Réduire commence à la source : économiser l’énergie, prendre les transports en commun, utiliser les énergies renouvelables, puis trier et recycler les déchets.',
    ],
    terms: [
        { name: 'La pollution', def: 'L’introduction dans le milieu naturel de matières ou d’énergie qui en perturbent l’équilibre et nuisent aux êtres vivants.' },
        { name: 'Le polluant', def: 'La matière ou l’agent qui cause la pollution : gaz, liquide, particule ou bruit.' },
        { name: 'La pluie acide', def: 'Une pluie devenue acide parce que des gaz acides se sont dissous dans l’eau de l’atmosphère.' },
        { name: 'Les gaz à effet de serre', def: 'Des gaz qui retiennent une partie de la chaleur de la Terre, surtout le dioxyde de carbone et le méthane.' },
        { name: 'L’effet de serre', def: 'L’élévation de la température moyenne de la Terre due à l’accumulation des gaz à effet de serre.' },
        { name: 'La couche d’ozone', def: 'Une couche de la haute atmosphère qui protège les êtres vivants des rayons ultraviolets.' },
        { name: 'Le recyclage', def: 'La réutilisation des déchets comme matière première pour fabriquer de nouveaux produits.' },
        { name: 'Le combustible fossile', def: 'Charbon, pétrole et gaz naturel ; leur combustion est une source majeure de polluants et de dioxyde de carbone.' },
    ],
    mistake: {
        wrong: (
            <>
                Confondre effet de serre et couche d’ozone en croyant que le <F>CO2</F> détruit l’ozone, ou croire que la pluie acide est une pluie ordinaire sans danger.
            </>
        ),
        fix: (
            <>
                L’effet de serre vient des gaz à effet de serre comme le <F>CO2</F>, et la destruction de l’ozone vient de gaz fabriqués comme les chlorofluorocarbures. La pluie acide est une eau où se sont dissous des acides formés à partir de <F>SO2</F> et de <F>NOx</F>.
            </>
        ),
    },
    rules: [
        'La pollution a plusieurs formes : air, eau et sol, et elle peut être naturelle ou due à l’activité humaine.',
        <>La combustion des combustibles fossiles donne <F>CO2</F>, <F>CO</F>, des oxydes de soufre <F>SO2</F>, des oxydes d’azote <F>NOx</F> et des particules.</>,
        <><F>SO2</F> et <F>NOx</F> se combinent à la vapeur d’eau de l’air pour former des acides : la pluie tombe acide et abîme les plantes, les lacs et les bâtiments.</>,
        <>L’augmentation du <F>CO2</F> renforce l’effet de serre : la température moyenne de la Terre monte et les climats changent.</>,
        'Certains gaz fabriqués, comme les chlorofluorocarbures, détruisent la couche d’ozone, et davantage d’ultraviolets atteignent alors le sol.',
        <>Le monoxyde de carbone <F>CO</F> est toxique ; il provient d’une combustion incomplète quand l’oxygène manque.</>,
        'Réduire la pollution commence à la source : économiser l’énergie, transports en commun, énergies renouvelables, puis tri et recyclage des déchets.',
    ],
    example: {
        prompt: (
            <>
                Une usine brûle un combustible qui contient du soufre. Expliquez comment se forme la pluie acide à partir de <F>SO2</F>, quel est son effet sur l’environnement, et comment on peut la limiter.
            </>
        ),
        steps: [
            <>La combustion libère le soufre sous forme de dioxyde de soufre : <F>S + O2 → SO2</F>.</>,
            <>Dans l’air, <F>SO2</F> s’oxyde en <F>SO3</F> : <F>2 SO2 + O2 → 2 SO3</F>.</>,
            <>Le <F>SO3</F> se combine à la vapeur d’eau et donne de l’acide sulfurique : <F>SO3 + H2O → H2SO4</F>.</>,
            <>De même, le <F>CO2</F> donne de l’acide carbonique avec l’eau : <F>CO2 + H2O → H2CO3</F>, un acide plus faible.</>,
            'Cette eau tombe acide et acidifie le sol et les lacs, abîme les racines et les poissons et attaque la pierre et le fer.',
            'L’effet passe d’un milieu à l’autre : le polluant de l’air arrive par la pluie dans l’eau, puis dans le sol.',
            'Pour limiter : désulfurer le combustible, installer des filtres dans les usines et remplacer les combustibles fossiles par des énergies plus propres.',
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Quel gaz issu de la combustion des combustibles fossiles compte le plus dans l’effet de serre ?</>,
            hint: <>C’est le même gaz que produisent la respiration et la combustion complète.</>,
            answer: <>Le dioxyde de carbone <F>CO2</F>, un gaz à effet de serre qui s’accumule dans l’air.</>,
            accept: [...c6.exercises[0].accept, 'le dioxyde de carbone', 'dioxyde de carbone'],
        },
        {
            n: 2,
            prompt: <>Quels deux gaz sont surtout responsables des pluies acides ?</>,
            hint: <>L’un vient du soufre et l’autre de l’azote.</>,
            answer: <>Le dioxyde de soufre <F>SO2</F> et les oxydes d’azote <F>NOx</F>.</>,
            accept: [...c6.exercises[1].accept, 'so2 et nox', 'so2, nox', 'so2 nox'],
        },
        {
            n: 3,
            prompt: <>Quel gaz toxique se forme lors d’une combustion incomplète ?</>,
            hint: <>Sa formule est <F>CO</F>, avec un seul atome de carbone.</>,
            answer: <>Le monoxyde de carbone <F>CO</F>, toxique car il prend la place de l’oxygène dans le sang.</>,
            accept: [...c6.exercises[2].accept, 'le monoxyde de carbone', 'monoxyde de carbone'],
        },
        {
            n: 4,
            prompt: <>Contre quoi la couche d’ozone protège-t-elle les êtres vivants ?</>,
            hint: <>Ce sont des rayons nocifs qui viennent du Soleil.</>,
            answer: <>Elle protège des rayons ultraviolets venus du Soleil.</>,
            accept: [...c6.exercises[3].accept, 'ultraviolets', 'les ultraviolets', 'rayons ultraviolets', 'uv'],
        },
        {
            n: 5,
            prompt: <>Quelle pratique réduit la pollution : brûler les déchets à l’air libre ou trier les déchets et les recycler ?</>,
            hint: <>Brûler à l’air libre dégage des gaz toxiques.</>,
            answer: <>Trier les déchets et les recycler, car cela réduit les déchets et les matières premières consommées.</>,
            accept: [...c6.exercises[4].accept, 'trier et recycler', 'le tri et le recyclage', 'recyclage', 'le recyclage'],
        },
    ],
    examIncluded: c6.examIncluded,
    examLead: <>La sixième unité n’est pas dans la liste de l’examen de la classe de 9e selon la dernière liste officielle publiée.</>,
    caveat: <>Les sections de cette unité sont tirées du document de chimie, à l’exclusion des parties suspendues qu’il indique.</>,
};
