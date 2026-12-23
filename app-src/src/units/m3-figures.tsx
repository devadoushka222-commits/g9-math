import React from 'react';
import { useI18n } from '../i18n';
import { Card, CircleLine, P } from './figures-kit';

const cap = {
    ar: [
        'الوضع النسبي بين مستقيم ودائرة يحدده البعد d عن المركز مقابل نصف القطر r.',
        'المسافة من نقطة إلى مستقيم هي طول العمود النازل من النقطة على المستقيم.',
        'حسب المقارنة: d > r لا لقاء، d = r مماس، d < r قاطع.',
        'المماس عمودي على نصف القطر عند نقطة التماس، فالمثلث OMA قائم في A.',
    ],
    fr: [
        'La position d’une droite par rapport à un cercle dépend de la distance d au centre comparée au rayon r.',
        'La distance d’un point à une droite est la longueur de la perpendiculaire abaissée du point.',
        'Selon la comparaison : d > r aucun point, d = r tangente, d < r sécante.',
        'La tangente est perpendiculaire au rayon au point de contact : le triangle OMA est rectangle en A.',
    ],
    en: [
        'The position of a line and a circle depends on the distance d from the centre against the radius r.',
        'The distance from a point to a line is the length of the perpendicular dropped from the point.',
        'Comparing them: d > r no meeting, d = r tangent, d < r secant.',
        'The tangent is perpendicular to the radius at the contact point, so triangle OMA is right-angled at A.',
    ],
};

function F({ index, children }: { index: number; children: React.ReactNode }) {
    const { lang } = useI18n();
    const lines = cap[lang] ?? cap.ar;
    return <Card caption={lines[index]}>{children}</Card>;
}

function ThreeCases() {
    const cases = [
        { d: 1.25, tag: 'd > r' },
        { d: 1, tag: 'd = r' },
        { d: 0.45, tag: 'd < r' },
    ];
    return (
        <svg viewBox="0 0 320 150" role="img" aria-label="three cases">
            {cases.map((c, i) => {
                const cx = 55 + i * 105;
                const cy = 68;
                const R = 30;
                const yl = cy + c.d * R;
                return (
                    <g key={c.tag}>
                        <circle cx={cx} cy={cy} r={R} fill="none" stroke={P.gold} strokeWidth="1.6" />
                        <circle cx={cx} cy={cy} r="2.4" fill={P.gold2} />
                        <line x1={cx - 40} y1={yl} x2={cx + 40} y2={yl} stroke={P.teal} strokeWidth="1.8" />
                        <text x={cx} y={cy + R + 26} textAnchor="middle" fontSize="11" fill={P.cream}>{c.tag}</text>
                    </g>
                );
            })}
        </svg>
    );
}

function Tangent() {
    return (
        <svg viewBox="0 0 320 160" role="img" aria-label="tangent">
            <circle cx="120" cy="80" r="46" fill="none" stroke={P.gold} strokeWidth="1.7" />
            <circle cx="120" cy="80" r="3" fill={P.gold2} />
            <line x1="120" y1="80" x2="186" y2="52" stroke={P.cream} strokeWidth="1.6" />
            <line x1="186" y1="52" x2="250" y2="118" stroke={P.teal} strokeWidth="1.8" />
            <path d="M186 52 l14 4 -4 14" fill="none" stroke={P.gold2} strokeWidth="1.4" />
            <text x="112" y="76" fontSize="12" fill={P.gold2}>O</text>
            <text x="190" y="46" fontSize="12" fill={P.gold2}>A</text>
            <text x="252" y="130" fontSize="11" fill={P.teal}>(Δ)</text>
        </svg>
    );
}

export const m3Figures: Record<number, React.ReactNode> = {
    0: <F index={0}><ThreeCases /></F>,
    1: <F index={1}><CircleLine d={2.2} r={3} label="d" /></F>,
    2: <F index={2}><ThreeCases /></F>,
    3: <F index={3}><Tangent /></F>,
};
