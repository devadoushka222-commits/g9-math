import React from 'react';
import { useI18n } from '../i18n';
import { Card, P } from './figures-kit';

const cap = {
    ar: [
        'الإلكترونات تتوزع في طبقات: K تتسع لاثنين، و L لثمانية، وكذلك M.',
        'نملأ الطبقة الأقرب إلى النواة أولاً، ولا نشغل طبقة قبل امتلاء التي قبلها.',
        'الطبقة الخارجية هي آخر طبقة مشغولة، وإلكتروناتها تحدد السلوك الكيميائي.',
        'في الجدول الدوري: عدد الطبقات يحدد الدورة، وعدد الإلكترونات الخارجية يحدد العمود.',
        'عناصر العمود نفسه تتشابه، والغاز النبيل طبقته الخارجية ممتلئة.',
    ],
    fr: [
        'Les électrons se répartissent en couches : K en reçoit 2, L et M en reçoivent 8.',
        'On remplit d’abord la couche la plus proche du noyau.',
        'La couche externe est la dernière occupée ; ses électrons font la chimie.',
        'Dans le tableau périodique : le nombre de couches donne la période, les électrons externes la colonne.',
        'Les éléments d’une même colonne se ressemblent ; le gaz noble a sa couche externe pleine.',
    ],
    en: [
        'Electrons sit in shells: K holds 2, L and M hold 8.',
        'Fill the shell nearest the nucleus first.',
        'The outer shell is the last occupied one; its electrons drive the chemistry.',
        'In the periodic table: shells give the period, outer electrons the column.',
        'Elements in one column behave alike; a noble gas has a full outer shell.',
    ],
};

function F({ index, children }: { index: number; children: React.ReactNode }) {
    const { lang } = useI18n();
    const lines = cap[lang] ?? cap.ar;
    return <Card caption={lines[index]}>{children}</Card>;
}

function Shells({ counts = [2, 8, 1], highlight = -1 }: { counts?: number[]; highlight?: number }) {
    const radii = [26, 44, 62];
    return (
        <svg viewBox="0 0 320 180" role="img" aria-label="electron shells">
            <circle cx="160" cy="90" r="10" fill={P.gold2} />
            {counts.map((n, s) => {
                const r = radii[s];
                const color = s === highlight ? P.gold2 : P.cream;
                return (
                    <g key={s}>
                        <circle cx="160" cy="90" r={r} fill="none" stroke={s === highlight ? P.gold2 : P.dim} strokeWidth={s === highlight ? 1.8 : 1.2} />
                        {Array.from({ length: n }).map((_, i) => {
                            const a = (2 * Math.PI * i) / n - Math.PI / 2;
                            return <circle key={i} cx={160 + r * Math.cos(a)} cy={90 + r * Math.sin(a)} r="3.6" fill={color} />;
                        })}
                        <text x={160 + r + 6} y={90 - 4} fontSize="11" fill={P.gold2}>{['K', 'L', 'M'][s]}</text>
                    </g>
                );
            })}
        </svg>
    );
}

function Table() {
    const cols = 4;
    const rows = 3;
    return (
        <svg viewBox="0 0 320 180" role="img" aria-label="periodic table">
            {Array.from({ length: rows }).map((_, r) =>
                Array.from({ length: cols }).map((__, c) => {
                    const x = 40 + c * 60;
                    const y = 30 + r * 44;
                    const marked = (r === 1 && c === 3) || (r === 2 && c === 3);
                    return (
                        <g key={`${r}-${c}`}>
                            <rect x={x} y={y} width="48" height="34" rx="5" fill="none" stroke={marked ? P.gold2 : P.dim} strokeWidth={marked ? 1.8 : 1} />
                            {marked && <circle cx={x + 24} cy={y + 17} r="4" fill={P.gold2} />}
                        </g>
                    );
                }),
            )}
            <text x="160" y="172" textAnchor="middle" fontSize="11" fill={P.cream}>colonne = électrons externes</text>
        </svg>
    );
}

export const c2Figures: Record<number, React.ReactNode> = {
    0: <F index={0}><Shells /></F>,
    1: <F index={1}><Shells counts={[2, 8, 0]} /></F>,
    2: <F index={2}><Shells counts={[2, 8, 1]} highlight={2} /></F>,
    3: <F index={3}><Table /></F>,
    4: <F index={4}><Table /></F>,
};
