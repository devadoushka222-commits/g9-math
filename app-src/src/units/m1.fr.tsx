import React from 'react';
import { F, Lesson } from '../lesson';
import { m1Figures } from './m1-figures';
import { m1 } from './m1';

/* French version of unit 1. The Arabic original is m1.tsx; the English version is m1.en.tsx.
   Exercises keep the Arabic accepted answers (accept, target) so a student who switches
   language sees the same exercise with the same correct answer. */

export const m1fr: Lesson = {
    title: 'Les nombres réels',
    fact: 'Mathématiques · Unité 1 · Les nombres réels',
    intro:
        'Cette unité présente les ensembles de nombres, la différence entre un nombre rationnel et un nombre irrationnel, la valeur absolue et la place des nombres sur une droite graduée. Elle se termine par cinq exercices corrigés aussitôt.',
    figures: m1Figures,
    explain: [
        'Tout nombre utilisé cette année est un nombre réel : il correspond à un seul point de la droite graduée.',
        'Les quatre ensembles s’emboîtent : tout entier naturel est un entier relatif, tout entier relatif est rationnel, et tout rationnel est réel.',
        <>Un nombre est rationnel s’il s’écrit sous forme de fraction de deux entiers ; sinon il est irrationnel, comme <F>√2</F>.</>,
        'La valeur absolue mesure la distance à zéro : elle n’est jamais négative.',
        'Chaque nombre a un opposé, qui change son signe, et un inverse, qui renverse la fraction lorsque le nombre n’est pas nul.',
    ],
    terms: [
        { name: 'Entier naturel', sym: 'ℕ', def: <>Les nombres qui servent à compter : <F ltr>0, 1, 2, 3, …</F></> },
        { name: 'Entier relatif', sym: 'ℤ', def: <>Les entiers naturels et leurs opposés : <F ltr>…, −2, −1, 0, 1, 2, …</F></> },
        {
            name: 'Nombre rationnel',
            sym: 'ℚ',
            def: 'Tout nombre qui s’écrit sous la forme d’une fraction dont le numérateur et le dénominateur sont des entiers, le dénominateur étant non nul.',
        },
        {
            name: 'Nombre irrationnel',
            def: <>Un nombre qui n’est pas rationnel. Il ne s’écrit pas sous forme de fraction, et son écriture décimale est illimitée et non périodique, comme <F>√2</F> et <F>π</F>.</>,
        },
        { name: 'Nombre réel', sym: 'ℝ', def: 'Tous les nombres rationnels et irrationnels. À chaque nombre réel correspond un seul point de la droite.' },
        { name: 'Valeur absolue', sym: '|x|', def: 'La distance du nombre à zéro sur la droite. Elle n’est jamais négative.' },
        {
            name: 'Opposé et inverse',
            def: <>L’opposé du nombre <F>x</F> est <F>−x</F>, et leur somme est nulle. Son inverse est <F>1/x</F>, et leur produit vaut un lorsque le nombre n’est pas nul.</>,
        },
    ],
    mistake: {
        wrong: (
            <>
                Confondre l’opposé et l’inverse : l’élève prend <F>4/3</F> pour l’opposé de <F>3/4</F>.
            </>
        ),
        fix: (
            <>
                L’opposé change seulement le signe, la fraction reste la même : l’opposé de <F>3/4</F> est <F>−3/4</F>. L’inverse
                renverse le numérateur et le dénominateur : l’inverse de <F>3/4</F> est <F>4/3</F>.
            </>
        ),
    },
    rules: [
        <>
            Tout entier naturel est un entier relatif, tout entier relatif est un nombre rationnel, et tout nombre rationnel est un nombre réel. Les ensembles sont emboîtés.
            <span className="app-formula"><F ltr>ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ</F></span>
        </>,
        'Un nombre est rationnel s’il s’écrit sous la forme d’une fraction dont le numérateur et le dénominateur sont des entiers et le dénominateur non nul. Son écriture décimale est finie ou périodique.',
        'Un nombre irrationnel ne s’écrit pas sous forme de fraction, et son écriture décimale est illimitée et non périodique.',
        'À chaque nombre réel correspond un seul point de la droite, et à chaque point un seul nombre réel. L’ordre des points suit l’ordre des nombres.',
        'La valeur absolue d’un nombre positif ou de zéro est ce nombre lui-même ; celle d’un nombre négatif est son opposé. Elle n’est jamais négative.',
        <>
            La racine carrée <F>√a</F> est définie pour <F>a ≥ 0</F>, et son carré redonne le nombre : <F>(√a)² = a</F>. Attention,{' '}
            <F>√(a²)</F> vaut <F>|a|</F> et non <F>a</F> lorsque le nombre est négatif.
        </>,
    ],
    example: {
        prompt: (
            <>
                Classez les nombres suivants, puis rangez-les dans l’ordre croissant : <F>−3</F>, <F>7/4</F>, <F>√9</F>, <F>√5</F>,{' '}
                <F ltr>0,121212…</F> et <F>π</F>
            </>
        ),
        steps: [
            <>Le nombre <F>−3</F> est un entier négatif : il est rationnel et réel.</>,
            <>Le nombre <F>7/4</F> est une fraction de deux entiers : il est rationnel. Sa valeur est <F>1,75</F> et son écriture décimale est finie.</>,
            <>Le nombre <F>√9</F> vaut <F>3</F> : il est naturel, donc entier relatif et rationnel.</>,
            <>Le nombre <F>√5</F> est irrationnel, car son écriture décimale est illimitée et non périodique. Sa valeur est environ <F>2,2360679</F>.</>,
            <>Le nombre <F ltr>0,121212…</F> est périodique : il est rationnel et vaut <F>4/33</F> après simplification.</>,
            <>Le nombre <F>π</F> est irrationnel, car son écriture décimale est illimitée et non périodique. Sa valeur est environ <F>3,14159265</F>.</>,
            <>
                Ordre croissant des six nombres :
                <span className="app-formula"><F ltr>−3 &lt; 0,121212… &lt; 7/4 &lt; √5 &lt; π</F></span>
            </>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>Le nombre <F>−7</F> est un entier négatif. À quel plus petit ensemble des trois appartient-il ? Écrivez : naturel, relatif ou rationnel.</>,
            hint: <>Les entiers naturels commencent à zéro et augmentent ; <F>−7</F> en fait-il partie ?</>,
            answer: <>Le plus petit ensemble auquel il appartient est celui des entiers relatifs. Le nombre <F>−7</F> est relatif, mais il n’est pas naturel car il est négatif. Il est aussi rationnel et réel, car tout entier relatif est rationnel.</>,
            accept: [...m1.exercises[0].accept, 'relatif', 'entier relatif', 'entiers relatifs', 'entier'],
        },
        {
            n: 2,
            prompt: <>Le nombre <F ltr>0,454545…</F> a une écriture décimale périodique. Écrivez-le sous forme de fraction irréductible.</>,
            hint: <>Appelez le nombre <F>x</F>, multipliez les deux membres par <F>100</F>, puis retranchez <F>x</F> du résultat.</>,
            answer: (
                <>
                    Posons <F>x = 0,454545…</F>, donc <F>100x = 45,454545…</F>. Par soustraction : <F>99x = 45</F>, d’où <F>x = 45/99</F>, et
                    en divisant par <F>9</F> on obtient <F>5/11</F>, la forme irréductible de la fraction.
                </>
            ),
            accept: m1.exercises[1].accept,
            target: m1.exercises[1].target,
            closeMessage: <>La valeur est juste, mais la fraction n’est pas irréductible. Divisez le numérateur et le dénominateur par <F>9</F>.</>,
        },
        {
            n: 3,
            prompt: <>Lequel des deux nombres est le plus grand : <F>√50</F> ou <F>7</F> ? Écrivez le plus grand.</>,
            hint: <>Comparez <F>50</F> avec <F>49</F>, et rappelez-vous que <F>√49 = 7</F>.</>,
            answer: (
                <>
                    <F>√50</F> est le plus grand. Comme <F>50 &gt; 49</F>, on a <F>√50 &gt; √49 = 7</F>. La valeur de <F>√50</F> est environ{' '}
                    <F>7,07</F>, donc supérieure à sept.
                </>
            ),
            accept: m1.exercises[2].accept,
        },
        {
            n: 4,
            prompt: <>Calculez <F>|2 − 9|</F></>,
            hint: <>Calculez d’abord l’expression entre les deux barres, puis prenez sa distance à zéro.</>,
            answer: <><F>2 − 9 = −7</F>, et <F>|−7| = 7</F>, car la valeur absolue est la distance à zéro.</>,
            accept: m1.exercises[3].accept,
            target: m1.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>Calculez <F>(√5)² − √36</F></>,
            hint: <>Le carré de la racine annule la racine, et la racine de <F>36</F> est un entier.</>,
            answer: <><F>(√5)² = 5</F> et <F>√36 = 6</F>, donc le résultat est <F>5 − 6 = −1</F>.</>,
            accept: m1.exercises[4].accept,
            target: m1.exercises[4].target,
        },
    ],
    examIncluded: m1.examIncluded,
    examLead: <>La première unité figure au programme de l’examen de la classe de 9e selon la dernière liste officielle publiée.</>,
};
