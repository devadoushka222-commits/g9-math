import React from 'react';
import { F, Lesson } from '../lesson';
import { m11Figures } from './m11-figures';
import { m11 } from './m11';

/* English version of unit 11. Arabic original: m11.tsx. French version: m11.fr.tsx.
   Accepted answers come from the Arabic exercise so the three languages agree. */

export const m11en: Lesson = {
    title: 'Statistical series',
    fact: 'Mathematics · Unit 11 · Statistical series',
    intro:
        'This unit covers the statistical series, frequencies and percentages, then the mean, the median and the range. It ends with five exercises checked instantly.',
    figures: m11Figures,
    explain: [
        'A statistical series is the set of results of a study made on a group of people about one feature, for example the marks of a class.',
        'We summarise the series in a table: each value with its frequency, the number of people who have that value; the frequencies add up to the number of people.',
        'The relative frequency of a value is its frequency divided by the total, and multiplied by 100 it gives the percentage.',
        'The mean locates the centre of the series, the median cuts it into two equal halves once the values are in order, and the range measures how spread out it is.',
        'The mean need not be a value of the series, while the median is a value of the series or the average of the two middle values.',
    ],
    terms: [
        { name: 'Statistical series', def: 'The set of results of a study made on a group about one feature.' },
        { name: 'Population', def: 'The group whose feature is studied; its size is the sum of the frequencies.' },
        { name: 'Feature', def: 'The property studied, quantitative (a number, a height, a mark) or qualitative (a colour, a sport).' },
        { name: 'Frequency', def: 'The number of people who have a given value of the feature.' },
        { name: 'Relative frequency', def: 'A value’s frequency divided by the total; multiplied by 100 it gives a percentage.' },
        { name: 'Cumulative frequency', def: 'The sum of the frequencies of the values less than or equal to a given value.' },
        { name: 'Mean', def: <>The sum of each value times its frequency, divided by the total number <span className="app-end"><F>N</F>.</span></> },
        { name: 'Median', def: 'The value that splits the series, once put in increasing order, into two equal parts.' },
        { name: 'Range', def: 'The largest value in the series minus the smallest.' },
    ],
    mistake: {
        wrong: (
            <>
                Dividing by the number of different values instead of the total frequency, looking for the median before putting the values in increasing
                order, or thinking the range is just the largest value.
            </>
        ),
        fix: (
            <>
                Always divide by the total frequency <F>N</F>, put the values in increasing order before finding the median, and remember that the range is the
                largest value minus the smallest.
            </>
        ),
    },
    rules: [
        <>The frequencies add up to the number of people in the population or the sample studied.</>,
        <>The relative frequencies add up to <F>1</F>, and the percentages add up to <span className="app-end"><F>100</F>.</span></>,
        <>The cumulative frequency of the last value equals the total frequency.</>,
        <>The mean is the sum of (value × frequency) divided by <F>N</F>, and it need not be a whole number.</>,
        <>Median: put the values in increasing order; if <F>N</F> is odd it is the middle value, if <F>N</F> is even it is the average of the two middle values.</>,
        <>The range is the largest value minus the smallest, and it measures how spread out the series is.</>,
        <>The percentage of a value is its relative frequency multiplied by <span className="app-end"><F>100</F>.</span></>,
    ],
    example: {
        prompt: (
            <>
                Marks of ten students: <F>8</F> twice, <F>10</F> five times, <F>12</F> three times. Work out the relative frequencies and percentages, then the mean, the median and the range.
            </>
        ),
        steps: [
            <>Total frequency: <F>2 + 5 + 3 = 10</F> students.</>,
            <>Relative frequencies: <F>2/10 = 0.2</F>, <F>5/10 = 0.5</F> and <F>3/10 = 0.3</F>, and they add up to <F>1</F></>,
            <>Percentages: <F>20%</F>, <F>50%</F> and <F>30%</F>, adding up to <F>100%</F></>,
            <>Value times frequency: <F>8 × 2 = 16</F>, <F>10 × 5 = 50</F> and <F>12 × 3 = 36</F>, and the sum is <F>102</F></>,
            <>Mean: <F>102 ÷ 10 = 10.2</F>, the average mark.</>,
            <>Put the values in order: <span className="app-end"><F>8 8 10 10 10 10 10 12 12 12</F>.</span> There is an even number of values, and the two middle ones are <F>10</F> and <F>10</F>, so the median is <F>10</F></>,
            <>Range: <F>12 − 8 = 4</F>, so the series is tight around the mean.</>,
        ],
    },
    exercises: [
        {
            n: 1,
            prompt: <>A series: the value <F>5</F> three times and the value <F>8</F> twice. What is its mean?</>,
            hint: <>Add the products <F>5 × 3</F> and <F>8 × 2</F>, then divide by <F>5</F>.</>,
            answer: <><F>(5 × 3 + 8 × 2) ÷ 5 = (15 + 16) ÷ 5 = 31 ÷ 5 = 6.2</F></>,
            accept: m11.exercises[0].accept,
            target: m11.exercises[0].target,
        },
        {
            n: 2,
            prompt: <>In the same series, what is the range?</>,
            hint: <>The range is the largest value minus the smallest value.</>,
            answer: <><F>8 − 5 = 3</F></>,
            accept: m11.exercises[1].accept,
            target: m11.exercises[1].target,
        },
        {
            n: 3,
            prompt: <>A series in order: <span className="app-end"><F>3 7 9 12 15</F>.</span> What is its median?</>,
            hint: <>There is an odd number of values, so the median is the middle one.</>,
            answer: <>There are <F>5</F> values, so the middle one is the third: <F>9</F></>,
            accept: m11.exercises[2].accept,
            target: m11.exercises[2].target,
        },
        {
            n: 4,
            prompt: <>In a series, the value <F>14</F> appears six times out of <F>10</F> people. What percentage is that value?</>,
            hint: <>The relative frequency is <F>6/10</F>, then multiply by <F>100</F>.</>,
            answer: <><F>6/10 = 0.6</F>, that is <F>60%</F></>,
            accept: m11.exercises[3].accept,
            target: m11.exercises[3].target,
        },
        {
            n: 5,
            prompt: <>The value <F>10</F> four times and the value <F>14</F> six times. What is the mean of the series?</>,
            hint: <>The sum is <F>40 + 84</F> over <F>10</F> people.</>,
            answer: <><F>(10 × 4 + 14 × 6) ÷ 10 = (40 + 84) ÷ 10 = 124 ÷ 10 = 12.4</F></>,
            accept: m11.exercises[4].accept,
            target: m11.exercises[4].target,
        },
    ],
    examIncluded: m11.examIncluded,
    examLead: <>The eleventh unit is not in the intermediate certificate exam list, according to the last official published list.</>,
};
