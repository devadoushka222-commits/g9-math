import React from 'react';
import { useI18n } from '../i18n';
import { Card, P } from './figures-kit';

const cap = {
    ar: [
        'التوتر U يميّز المولّد أو الفرق الكهربائي بين طرفي عنصر في الدارة.',
        'وحدته الفولط V، ويُقاس بالفولط متر على التوازي مع العنصر.',
        'التوتر المستمر ثابت القيمة والاتجاه مع الزمن، ومصدره بطارية.',
        'على التسلسل: U = U1 + U2، فالتوترات تتجمع.',
        'على التوازي: التوتر بين طرفي كل فرع يساوي توتر المجموعة.',
    ],
    fr: [
        'La tension U caractérise le générateur ou la différence de potentiel entre les bornes.',
        'Son unité est le volt V ; on la mesure au voltmètre, en dérivation.',
        'Une tension continue garde la même valeur et le même sens : c’est la pile.',
        'En série : U = U1 + U2, les tensions s’additionnent.',
        'En dérivation : la tension est la même aux bornes de chaque branche.',
    ],
    en: [
        'The voltage U is the generator value or the potential difference across a component.',
        'Its unit is the volt V; it is measured with a voltmeter connected in parallel.',
        'A direct voltage keeps the same value and direction: a battery.',
        'In series: U = U1 + U2, the voltages add up.',
        'In parallel: the voltage across each branch is the same.',
    ],
};

function F({ index, children }: { index: number; children: React.ReactNode }) {
    const { lang } = useI18n();
    const lines = cap[lang] ?? cap.ar;
    return <Card caption={lines[index]}>{children}</Card>;
}

function Battery({ label = 'U' }: { label?: string }) {
    return (
        <svg viewBox="0 0 320 130" role="img" aria-label="battery">
            <line x1="60" y1="40" x2="60" y2="90" stroke={P.cream} strokeWidth="2" />
            <line x1="74" y1="52" x2="74" y2="78" stroke={P.cream} strokeWidth="2" />
            <line x1="60" y1="40" x2="120" y2="40" stroke={P.gold} strokeWidth="1.8" />
            <line x1="74" y1="90" x2="120" y2="90" stroke={P.teal} strokeWidth="1.8" />
            <text x="46" y="70" fontSize="12" fill={P.gold2}>+</text>
            <text x="84" y="70" fontSize="12" fill={P.dim}>−</text>
            <text x="150" y="70" fontSize="14" fill={P.gold2}>{label}</text>
        </svg>
    );
}

function Series() {
    return (
        <svg viewBox="0 0 320 140" role="img" aria-label="series">
            <line x1="30" y1="40" x2="290" y2="40" stroke={P.cream} strokeWidth="1.6" />
            <line x1="30" y1="100" x2="290" y2="100" stroke={P.cream} strokeWidth="1.6" />
            <rect x="90" y="26" width="40" height="28" rx="5" fill="none" stroke={P.gold} strokeWidth="1.6" />
            <rect x="190" y="26" width="40" height="28" rx="5" fill="none" stroke={P.gold} strokeWidth="1.6" />
            <text x="110" y="18" textAnchor="middle" fontSize="11" fill={P.gold2}>U1</text>
            <text x="210" y="18" textAnchor="middle" fontSize="11" fill={P.gold2}>U2</text>
            <line x1="30" y1="40" x2="30" y2="100" stroke={P.cream} strokeWidth="1.6" />
            <line x1="290" y1="40" x2="290" y2="100" stroke={P.cream} strokeWidth="1.6" />
            <text x="160" y="126" textAnchor="middle" fontSize="12" fill={P.cream}>U = U1 + U2</text>
        </svg>
    );
}

function Parallel() {
    return (
        <svg viewBox="0 0 320 150" role="img" aria-label="parallel">
            <line x1="30" y1="40" x2="290" y2="40" stroke={P.cream} strokeWidth="1.6" />
            <line x1="30" y1="110" x2="290" y2="110" stroke={P.cream} strokeWidth="1.6" />
            <line x1="120" y1="40" x2="120" y2="110" stroke={P.gold} strokeWidth="1.6" />
            <line x1="200" y1="40" x2="200" y2="110" stroke={P.teal} strokeWidth="1.6" />
            <text x="104" y="80" fontSize="11" fill={P.gold2}>U1</text>
            <text x="206" y="80" fontSize="11" fill={P.teal}>U2</text>
            <text x="160" y="136" textAnchor="middle" fontSize="12" fill={P.cream}>U1 = U2 = U</text>
        </svg>
    );
}

export const p1Figures: Record<number, React.ReactNode> = {
    0: <F index={0}><Battery /></F>,
    1: <F index={1}><Battery label="U (voltmètre)" /></F>,
    2: <F index={2}><Battery label="— constant" /></F>,
    3: <F index={3}><Series /></F>,
    4: <F index={4}><Parallel /></F>,
};
