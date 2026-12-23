import React from 'react';
import { F, Lesson } from '../lesson';
import { c3Figures } from './c3-figures';
import { c3 } from './c3';

/* French version of chemistry unit 3. The Arabic original is c3.tsx; the English version is c3.en.tsx. */

export const c3fr: Lesson = {
    title: 'La liaison chimique',
    fact: 'Chimie · Unité 3 · Liaison chimique',
    intro:
        'Cette unité présente la liaison ionique et la liaison covalente, et la façon dont se forment les ions et les formules chimiques. Elle se termine par cinq exercices corrigés aussitôt.',
    figures: c3Figures,
    explain: [
        'Les atomes se lient pour compléter leur couche externe et devenir plus stables ; la liaison chimique est la force qui les attire l’un vers l’autre.',
        <>Dans la liaison ionique, des électrons passent d’un métal à un non-métal, formant un ion positif et un ion négatif qui s’attirent électriquement, comme dans <F>NaCl</F>.</>,
        <>Dans la liaison covalente, deux atomes non métalliques mettent des électrons en commun au lieu de se les échanger, comme dans <F>H2O</F> et <F>CO2</F>.</>,
        <>La formule chimique s’écrit de façon que la somme des charges soit nulle, d’où la formule <F>MgCl2</F>.</>,
        'Les composés ioniques conduisent le courant en solution ou à l’état fondu, car leurs ions y sont libres de se déplacer ; les composés covalents, eux, ne le conduisent généralement pas.',
    ],
    terms: [
        { name: 'La liaison chimique', def: 'Une force qui attire deux atomes ou deux ions et forme un ensemble stable.' },
        { name: 'La liaison ionique', def: 'Une attraction électrique entre un ion positif et un ion négatif après un transfert d’électrons.' },
        { name: 'L’ion positif', def: 'Un atome qui a perdu des électrons et porte donc une charge positive.' },
        { name: 'L’ion négatif', def: 'Un atome qui a gagné des électrons et porte donc une charge négative.' },
        { name: 'La liaison covalente', def: 'Une liaison formée par la mise en commun d’électrons entre deux atomes non métalliques.' },
        { name: 'Les électrons mis en commun', def: 'Les électrons que deux atomes partagent dans une liaison covalente.' },
        { name: 'La formule chimique', def: 'Une écriture symbolique qui indique la nature et le nombre des atomes d’un composé.' },
    ],
    mistake: {
        wrong: (
            <>
                Écrire la formule sans équilibrer les charges, par exemple <F>MgCl</F>, confondre liaison ionique et liaison covalente en croyant que l’eau est ionique, ou dire que la liaison covalente est un transfert d’électrons.
            </>
        ),
        fix: (
            <>
                Dans un composé ionique on équilibre les charges : <F>Mg²⁺</F> avec deux ions <F>Cl⁻</F> donne <F>MgCl2</F>. Dans une liaison covalente, l’électron n’est pas transféré mais partagé, et l’eau <F>H2O</F> est un composé covalent.
            </>
        ),
    },
    rules: [
        'Les atomes se lient pour compléter leur couche externe : huit électrons pour les non-métaux, deux pour l’hydrogène.',
        'Dans la liaison ionique, des électrons passent d’un atome métallique à un atome non métallique, formant deux ions qui s’attirent.',
        <>Dans le chlorure de sodium, <F>Na</F> perd un électron et devient <F>Na⁺</F>, tandis que <F>Cl</F> gagne un électron et devient <F>Cl⁻</F> : l’attraction entre eux est la liaison.</>,
        <>Dans la liaison covalente, deux atomes non métalliques mettent des électrons en commun, comme dans <F>H2O</F> et <F>CO2</F>.</>,
        'La formule chimique d’un composé ionique s’écrit de façon que la somme des charges soit nulle.',
        'Les composés ioniques conduisent le courant en solution ou à l’état fondu, les composés covalents ne le conduisent généralement pas.',
    ],
    example: {
        prompt: (
            <>
                Un atome de magnésium <F>(Z = 12)</F> et un atome de chlore <F>(Z = 17)</F>. Quel ion chacun forme-t-il, et quelle est la formule du composé obtenu ?
            </>
        ),
        steps: [
            <>Répartition du magnésium <F>K2 L8 M2</F> : il perd les deux électrons de sa couche externe et devient <F>Mg²⁺</F>.</>,
            <>Répartition du chlore <F>K2 L8 M7</F> : il lui manque un électron pour compléter sa couche, il devient <F>Cl⁻</F>.</>,
            'L’ion magnésium porte deux charges positives et l’ion chlorure une charge négative.',
            'Pour l’équilibre, il faut un ion chlorure pour chaque charge positive, donc deux ions chlorure pour un ion magnésium.',
            <>Formule : <F>MgCl2</F>, et la somme des charges vaut <F>(+2) + 2 × (−1) = 0</F>.</>,
            <>Vérification des nombres : un atome de magnésium et deux atomes de chlore, et deux électrons sont passés du magnésium aux deux atomes de chlore, un par atome.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Un atome de numéro atomique <F>Z = 11</F> a perdu un électron. Quelle est la charge de l’ion obtenu ? Écrivez la charge avec son signe.</>,
            hint: <>Perdre un électron donne une charge positive d’un électron.</>,
            answer: <>La charge est <F>+1</F>, car l’atome a perdu un électron de charge négative.</>,
            accept: [...c3.exercises[0].accept, '+ 1'],
        },
        {
            n: 2,
            prompt: <>Un atome de numéro atomique <F>Z = 17</F> a gagné un électron. Quelle est la charge de l’ion obtenu ? Écrivez la charge avec son signe.</>,
            hint: <>Gagner un électron donne une charge négative d’un électron.</>,
            answer: <>La charge est <F>−1</F>, car l’atome a gagné un électron.</>,
            accept: c3.exercises[1].accept,
        },
        {
            n: 3,
            prompt: <>Quelle est la formule du composé formé par l’ion <F>Mg²⁺</F> et l’ion <F>Cl⁻</F> ?</>,
            hint: <>Rendez la somme des charges nulle.</>,
            answer: (
                <>
                    Deux ions <F>Cl⁻</F> pour un <F>Mg²⁺</F>, donc la formule est <F>MgCl2</F>.
                </>
            ),
            accept: c3.exercises[2].accept,
        },
        {
            n: 4,
            prompt: <>Combien d’électrons chaque hydrogène met-il en commun dans la molécule <F>H2</F> pour compléter sa couche, qui en contient deux ?</>,
            hint: <>Chaque atome d’hydrogène possède un électron.</>,
            answer: <>Chaque hydrogène met un électron en commun, si bien que chacun en compte deux en partage.</>,
            accept: c3.exercises[3].accept,
            target: c3.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>Quelle est la liaison dans la molécule d’eau <F>H2O</F> : ionique ou covalente ?</>,
            hint: <>L’eau est formée de deux non-métaux qui partagent des électrons.</>,
            answer: <>La liaison est covalente, car l’oxygène et l’hydrogène sont deux non-métaux qui mettent des électrons en commun.</>,
            accept: [...c3.exercises[4].accept, 'covalente', 'la covalente'],
        },
    ],
    examIncluded: c3.examIncluded,
    examLead: <>La troisième unité figure dans la liste de l’examen de la classe de 9e selon la dernière liste officielle publiée.</>,
    caveat: <>Les sections de cette unité sont tirées du document de chimie, à l’exclusion des parties suspendues qu’il indique.</>,
};
