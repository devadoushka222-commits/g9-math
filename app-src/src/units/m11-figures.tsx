import React from 'react';
import { useI18n } from '../i18n';
import { Card, NumberLine, P } from './figures-kit';

const cap = {
    ar: [
        'السلسلة الإحصائية: نتائج دراسة على مجموعة أفراد بخصوص ميزة واحدة.',
        'نلخّص السلسلة في جدول: كل قيمة وبجانبها تكرارها، ومجموع التكرارات عدد الأفراد.',
        'التكرار النسبي = التكرار ÷ مجموع التكرارات، ونضربه في مئة فتصير النسبة المئوية.',
        'المتوسط يقيس المركز، والوسيط يقسم السلسلة المرتبة قسمين، والمدى يقيس الانتشار.',
        'المتوسط قد لا يكون قيمة من السلسلة، بخلاف الوسيط.',
    ],
    fr: [
        'Une série statistique : les résultats d’une étude sur un caractère.',
        'On résume par un tableau : chaque valeur avec son effectif ; le total est l’effectif global.',
        'Effectif relatif = effectif ÷ effectif total ; multiplié par 100 il donne le pourcentage.',
        'La moyenne centre la série, la médiane la coupe en deux, l’étendue mesure la dispersion.',
        'La moyenne peut ne pas être une valeur de la série, contrairement à la médiane.',
    ],
    en: [
        'A statistical series: the results of a study on one characteristic.',
        'Summarise it in a table: each value with its frequency; the total is the number of individuals.',
        'Relative frequency = frequency ÷ total; times 100 it gives the percentage.',
        'The mean centres the series, the median splits it in two, the range measures spread.',
        'The mean need not be a value of the series, unlike the median.',
    ],
};

function F({ index, children }: { index: number; children: React.ReactNode }) {
    const { lang } = useI18n();
    const lines = cap[lang] ?? cap.ar;
    return <Card caption={lines[index]}>{children}</Card>;
}

function Table({ head, rows }: { head: string[]; rows: (string | number)[][] }) {
    const cols = head.length;
    const w = 280 / cols;
    return (
        <svg viewBox="0 0 320 170" role="img" aria-label="table">
            <rect x="20" y="20" width={280} height={28 + rows.length * 26} rx="8" fill="none" stroke={P.gold} strokeWidth="1.4" />
            {head.map((h, i) => (
                <text key={i} x={20 + w * (i + 0.5)} y={42} textAnchor="middle" fontSize="12" fill={P.gold2}>{h}</text>
            ))}
            <line x1="20" y1="52" x2="300" y2="52" stroke={P.gold} strokeWidth="1" />
            {rows.map((row, r) =>
                row.map((cell, i) => (
                    <text key={`${r}-${i}`} x={20 + w * (i + 0.5)} y={74 + r * 26} textAnchor="middle" fontSize="12" fill={P.cream}>{cell}</text>
                )),
            )}
        </svg>
    );
}

function Bars() {
    const data = [{ v: 8, n: 3 }, { v: 10, n: 5 }, { v: 12, n: 4 }, { v: 14, n: 2 }];
    const max = 5;
    return (
        <svg viewBox="0 0 320 160" role="img" aria-label="bars">
            <line x1="40" y1="130" x2="300" y2="130" stroke={P.dim} strokeWidth="1.2" />
            <line x1="40" y1="20" x2="40" y2="130" stroke={P.dim} strokeWidth="1.2" />
            {data.map((d, i) => {
                const h = (d.n / max) * 95;
                return (
                    <g key={d.v}>
                        <rect x={58 + i * 62} y={130 - h} width="34" height={h} rx="5" fill={i === 1 ? P.gold2 : P.gold} />
                        <text x={75 + i * 62} y={124 - h} textAnchor="middle" fontSize="11" fill={P.cream}>{d.n}</text>
                        <text x={75 + i * 62} y={146} textAnchor="middle" fontSize="11" fill={P.dim}>{d.v}</text>
                    </g>
                );
            })}
        </svg>
    );
}

export const m11Figures: Record<number, React.ReactNode> = {
    0: <F index={0}><NumberLine from={8} to={14} points={[{ at: 8 }, { at: 10 }, { at: 10, label: '10' }, { at: 12 }, { at: 14 }]} /></F>,
    1: <F index={1}><Table head={['valeur', 'effectif']} rows={[[8, 3], [10, 5], [12, 4], [14, 2]]} /></F>,
    2: <F index={2}><Bars /></F>,
    3: <F index={3}><NumberLine from={8} to={14} points={[{ at: 10, label: 'médiane', color: P.gold2 }, { at: 14, label: 'étendue', color: P.teal }]} /></F>,
    4: <F index={4}><NumberLine from={8} to={14} points={[{ at: 9, label: '' }, { at: 10 }, { at: 13 }, { at: 14 }, { at: 11.5, label: 'moyenne', color: P.teal }]} /></F>,
};
