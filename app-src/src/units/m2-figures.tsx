import React from 'react';
import { useI18n } from '../i18n';
import { Card, Coord, P } from './figures-kit';

const cap = {
    ar: [
        'كثير الحدود مجموع حدود، وكل حد عدد مضروب بمجهول مرفوع إلى أس طبيعي.',
        'درجة كثير الحدود هي أكبر أس معامله غير معدوم؛ هنا الدرجة 2.',
        'الحدود المتشابهة فقط تُجمع: 3x² + 2x² = 5x²، أما 5x فتبقى وحدها.',
        'جذر كثير الحدود هو العدد الذي يجعله صفراً: هنا الجذران 1 و 2.',
    ],
    fr: [
        'Un polynôme est une somme de termes, chaque terme étant un nombre multiplié par une puissance de x.',
        'Le degré est le plus grand exposant dont le coefficient n’est pas nul : ici 2.',
        'On ne réduit que les termes semblables : 3x² + 2x² = 5x², alors que 5x reste seul.',
        'Une racine est une valeur qui annule le polynôme : ici 1 et 2.',
    ],
    en: [
        'A polynomial is a sum of terms, each a number times a power of x.',
        'The degree is the largest power with a non-zero coefficient: here 2.',
        'Only like terms combine: 3x² + 2x² = 5x², while 5x stays on its own.',
        'A root is a value that makes the polynomial zero: here 1 and 2.',
    ],
};

function F({ index, children }: { index: number; children: React.ReactNode }) {
    const { lang } = useI18n();
    const lines = cap[lang] ?? cap.ar;
    return <Card caption={lines[index]}>{children}</Card>;
}

function Terms() {
    const items = [
        { t: '3x²', c: P.gold },
        { t: '− 5x', c: P.teal },
        { t: '+ 2', c: P.cream },
    ];
    return (
        <svg viewBox="0 0 320 110" role="img" aria-label="terms">
            {items.map((it, i) => (
                <g key={it.t}>
                    <rect x={24 + i * 94} y="34" width="80" height="42" rx="10" fill="none" stroke={it.c} strokeWidth="1.6" />
                    <text x={64 + i * 94} y="62" textAnchor="middle" fontSize="18" fill={it.c}>{it.t}</text>
                </g>
            ))}
            <text x="160" y="98" textAnchor="middle" fontSize="11" fill={P.dim}>P(x) = 3x² − 5x + 2</text>
        </svg>
    );
}

function Like() {
    return (
        <svg viewBox="0 0 320 120" role="img" aria-label="like terms">
            <rect x="20" y="26" width="90" height="34" rx="8" fill="none" stroke={P.gold} strokeWidth="1.5" />
            <text x="65" y="49" textAnchor="middle" fontSize="15" fill={P.gold}>3x²</text>
            <text x="122" y="49" fontSize="16" fill={P.cream}>+</text>
            <rect x="140" y="26" width="90" height="34" rx="8" fill="none" stroke={P.gold} strokeWidth="1.5" />
            <text x="185" y="49" textAnchor="middle" fontSize="15" fill={P.gold}>2x²</text>
            <text x="242" y="49" fontSize="16" fill={P.cream}>=</text>
            <rect x="258" y="26" width="52" height="34" rx="8" fill="none" stroke={P.gold2} strokeWidth="1.8" />
            <text x="284" y="49" textAnchor="middle" fontSize="15" fill={P.gold2}>5x²</text>
            <rect x="20" y="76" width="90" height="30" rx="8" fill="none" stroke={P.teal} strokeWidth="1.5" strokeDasharray="4 3" />
            <text x="65" y="96" textAnchor="middle" fontSize="14" fill={P.teal}>5x</text>
            <text x="122" y="96" fontSize="11" fill={P.dim}>≠</text>
        </svg>
    );
}

function Degree() {
    return (
        <svg viewBox="0 0 320 110" role="img" aria-label="degree">
            <rect x="26" y="30" width="96" height="44" rx="10" fill="none" stroke={P.gold2} strokeWidth="2.4" />
            <text x="74" y="60" textAnchor="middle" fontSize="19" fill={P.gold2}>3x²</text>
            <text x="136" y="60" fontSize="17" fill={P.cream}>− 5x + 2</text>
            <text x="160" y="98" textAnchor="middle" fontSize="12" fill={P.gold}>deg = 2</text>
        </svg>
    );
}

export const m2Figures: Record<number, React.ReactNode> = {
    0: <F index={0}><Terms /></F>,
    1: <F index={1}><Degree /></F>,
    2: <F index={2}><Like /></F>,
    3: <F index={3}><Coord line={{ m: 0, p: 0 }} points={[{ x: 1, y: 0, label: '1' }, { x: 2, y: 0, label: '2', color: P.gold }]} xRange={[-1, 4]} yRange={[-1, 3]} /></F>,
};
