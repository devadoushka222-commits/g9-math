import React from 'react';
import { F, Lesson } from '../lesson';
import { c5Figures } from './c5-figures';
import { c5 } from './c5';

/* French version of chemistry unit 5. The Arabic original is c5.tsx; the English version is c5.en.tsx. */

export const c5fr: Lesson = {
    title: 'Chimie organique : les hydrocarbures aliphatiques',
    fact: 'Chimie · Unité 5 · Hydrocarbures aliphatiques',
    intro:
        'Cette unité présente l’hydrocarbure et la chaîne carbonée, les alcanes, les alcènes et les alcynes avec leurs formules générales, et leur combustion. Elle se termine par cinq exercices corrigés aussitôt.',
    figures: c5Figures,
    explain: [
        'Un hydrocarbure est un composé organique formé uniquement de carbone et d’hydrogène, et le carbone est tétravalent : il forme quatre liaisons.',
        'La chaîne d’un hydrocarbure aliphatique est ouverte, non cyclique, et les composés se nomment d’après le nombre de leurs atomes de carbone.',
        <>Un alcane est un hydrocarbure saturé, dont toutes les liaisons sont simples, de formule générale <F>CnH2n+2</F>.</>,
        <>Un alcène contient une double liaison <F>C=C</F> et a pour formule <F>CnH2n</F> ; un alcyne contient une triple liaison <F>C≡C</F> et a pour formule <F>CnH2n−2</F>.</>,
        <>La combustion complète donne <F>CO2</F> et <F>H2O</F> ; l’incomplète donne du monoxyde de carbone <F>CO</F> et du carbone.</>,
    ],
    terms: [
        { name: 'L’hydrocarbure', def: 'Un composé organique formé uniquement des éléments carbone et hydrogène.' },
        { name: 'Aliphatique', def: 'Se dit d’un hydrocarbure dont la chaîne est ouverte, donc non cyclique.' },
        { name: 'L’alcane', def: <>Un hydrocarbure saturé de formule générale <F>CnH2n+2</F>, où toutes les liaisons du carbone sont simples.</> },
        { name: 'L’alcène', def: <>Un hydrocarbure insaturé contenant une double liaison <F>C=C</F>, de formule générale <F>CnH2n</F>.</> },
        { name: 'L’alcyne', def: <>Un hydrocarbure insaturé contenant une triple liaison <F>C≡C</F>, de formule générale <F>CnH2n−2</F>.</> },
        { name: 'Saturé et insaturé', def: 'Un composé saturé n’a que des liaisons simples ; un composé insaturé a au moins une double ou triple liaison.' },
        { name: 'La combustion', def: 'La réaction de l’hydrocarbure avec le dioxygène ; elle donne du dioxyde de carbone et de l’eau lorsqu’elle est complète.' },
    ],
    mistake: {
        wrong: (
            <>
                Croire qu’un alcène est saturé, écrire la formule d’un alcyne <F>CnH2n</F>, ou équilibrer une combustion sans compter les atomes d’oxygène des produits, en écrivant par exemple <F>C3H8 + 4 O2</F>.
            </>
        ),
        fix: (
            <>
                Un alcane est saturé, de formule <F>CnH2n+2</F>, et un alcyne est insaturé, de formule <F>CnH2n−2</F>. Pour équilibrer, on compte l’oxygène des produits : <F>C3H8 + 5 O2 → 3 CO2 + 4 H2O</F>.
            </>
        ),
    },
    rules: [
        'Un hydrocarbure n’est formé que de carbone et d’hydrogène, et le carbone tétravalent forme quatre liaisons.',
        <>La formule générale d’un alcane est <F>CnH2n+2</F> : le méthane <F>CH4</F>, puis l’éthane <F>C2H6</F>, le propane <F>C3H8</F> et le butane <F>C4H10</F>.</>,
        <>La formule générale d’un alcène est <F>CnH2n</F> ; le premier est l’éthylène <F>C2H4</F>, avec une double liaison.</>,
        <>La formule générale d’un alcyne est <F>CnH2n−2</F> ; le premier est l’acétylène <F>C2H2</F>, avec une triple liaison.</>,
        <>La combustion complète donne <F>CO2</F> et <F>H2O</F> et demande assez de dioxygène ; l’incomplète donne du monoxyde de carbone <F>CO</F> et du carbone.</>,
        <>Pour équilibrer la combustion d’un alcane : <F>CnH2n+2 + (3n+1)/2 O2 → n CO2 + (n+1) H2O</F>.</>,
        'Le nombre d’atomes d’hydrogène d’un alcane vaut deux fois le nombre d’atomes de carbone plus deux.',
    ],
    example: {
        prompt: (
            <>
                Écrivez l’équation de la combustion complète du propane <F>C3H8</F> et indiquez le nombre de molécules de dioxygène, de dioxyde de carbone et d’eau nécessaires.
            </>
        ),
        steps: [
            <>On écrit la formule : <F>C3H8</F>, avec <F>3</F> atomes de carbone et <F>8</F> atomes d’hydrogène.</>,
            <>Le carbone donne du dioxyde de carbone : <F>3 CO2</F>, car chaque atome de carbone donne une molécule de <F>CO2</F>.</>,
            <>L’hydrogène donne de l’eau : <F>8 ÷ 2 = 4 H2O</F>, car chaque molécule d’eau demande deux atomes d’hydrogène.</>,
            <>On compte les atomes d’oxygène des produits : <F>3 × 2 + 4 = 10</F> atomes.</>,
            <>Il faut donc <F>10 ÷ 2 = 5</F> molécules de dioxygène <F>O2</F>.</>,
            <>L’équation équilibrée : <F>C3H8 + 5 O2 → 3 CO2 + 4 H2O</F>.</>,
            <>Vérification : carbone <F>3 = 3</F>, hydrogène <F>8 = 8</F>, oxygène <F>10 = 10</F> : l’équation est équilibrée.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Un alcane compte <F>4</F> atomes de carbone. Combien a-t-il d’atomes d’hydrogène ?</>,
            hint: <>Formule de l’alcane : <F>CnH2n+2</F>.</>,
            answer: <><F>2n + 2 = 2 × 4 + 2 = 10</F>, donc la formule est <F>C4H10</F>, le butane.</>,
            accept: c5.exercises[0].accept,
            target: c5.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>Un alcène compte <F>3</F> atomes de carbone. Combien a-t-il d’atomes d’hydrogène ?</>,
            hint: <>Formule de l’alcène : <F>CnH2n</F>.</>,
            answer: <><F>2n = 2 × 3 = 6</F>, donc la formule est <F>C3H6</F>.</>,
            accept: c5.exercises[1].accept,
            target: c5.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>Combien de molécules de dioxygène <F>O2</F> faut-il pour la combustion complète d’une molécule de méthane <F>CH4</F> ?</>,
            hint: <>Équation : <F>CH4 + 2 O2 → CO2 + 2 H2O</F>.</>,
            answer: <><F>CH4 + 2 O2 → CO2 + 2 H2O</F> : il faut deux molécules de dioxygène.</>,
            accept: c5.exercises[2].accept,
            target: c5.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>Un alcane compte <F>5</F> atomes de carbone. Combien a-t-il d’atomes d’hydrogène ?</>,
            hint: <>Appliquez <F>2n + 2</F>.</>,
            answer: <><F>2 × 5 + 2 = 12</F>, donc la formule est <F>C5H12</F>.</>,
            accept: c5.exercises[3].accept,
            target: c5.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>Combustion complète d’une molécule d’éthane <F>C2H6</F> : combien de molécules de dioxyde de carbone <F>CO2</F> se forment ?</>,
            hint: <>Chaque atome de carbone donne une molécule de <F>CO2</F>.</>,
            answer: <><F>C2H6 + 7/2 O2 → 2 CO2 + 3 H2O</F> : il se forme deux molécules de <F>CO2</F>.</>,
            accept: c5.exercises[4].accept,
            target: c5.exercises[4].target,
        },
    ],
    examIncluded: c5.examIncluded,
    examLead: <>La cinquième unité n’est pas dans la liste de l’examen de la classe de 9e selon la dernière liste officielle publiée.</>,
    caveat: <>Les sections de cette unité sont tirées du document de chimie, à l’exclusion des parties suspendues qu’il indique.</>,
};
