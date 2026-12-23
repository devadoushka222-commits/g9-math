import React from 'react';
import { useI18n } from '../i18n';
import { Card, P } from './figures-kit';

const cap = {
    ar: [
        'يصل التيار إلى المنازل بتوتر متناوب 220 V وتواتر 50 Hz.',
        'في المأخذ ثلاثة أسلاك: الطور والحيادي وسلك الأرض.',
        'لكل سلك لون متعارف عليه، والتمييز بينها ضروري قبل أي عمل.',
        'القاطع التفاضلي يحمي الشخص، والمصهر يحمي الأجهزة.',
        'سلك الأرض يحوّل التيار المتسرب إلى الأرض فيقطع الدارة.',
    ],
    fr: [
        'Le courant arrive au logement en alternatif : 220 V efficaces, 50 Hz.',
        'Une prise a trois fils : la phase, le neutre et la terre.',
        'Chaque fil a une couleur normalisée, à repérer avant toute intervention.',
        'Le disjoncteur différentiel protège la personne, le fusible protège les appareils.',
        'La terre évacue le courant de fuite et fait couper le circuit.',
    ],
    en: [
        'Power reaches homes as alternating current: 220 V effective, 50 Hz.',
        'A socket has three wires: live, neutral and earth.',
        'Each wire has a standard colour, to identify before any work.',
        'The residual-current breaker protects the person, the fuse protects the appliances.',
        'The earth wire carries the leakage current away and trips the circuit.',
    ],
};

function F({ index, children }: { index: number; children: React.ReactNode }) {
    const { lang } = useI18n();
    const lines = cap[lang] ?? cap.ar;
    return <Card caption={lines[index]}>{children}</Card>;
}

function Socket() {
    return (
        <svg viewBox="0 0 320 160" role="img" aria-label="socket">
            <rect x="110" y="24" width="100" height="112" rx="16" fill="none" stroke={P.gold} strokeWidth="1.8" />
            <circle cx="140" cy="70" r="6" fill={P.cream} />
            <circle cx="180" cy="70" r="6" fill={P.cream} />
            <rect x="150" y="100" width="20" height="14" rx="4" fill={P.teal} />
            <text x="160" y="150" textAnchor="middle" fontSize="12" fill={P.gold2}>220 V · 50 Hz</text>
        </svg>
    );
}

function Wires() {
    const wires = [
        { c: P.gold, t: 'phase' },
        { c: P.teal, t: 'neutre' },
        { c: P.gold2, t: 'terre' },
    ];
    return (
        <svg viewBox="0 0 320 150" role="img" aria-label="wires">
            {wires.map((w, i) => (
                <g key={w.t}>
                    <line x1="40" y1={40 + i * 34} x2="210" y2={40 + i * 34} stroke={w.c} strokeWidth="4" strokeLinecap="round" />
                    <text x="220" y={45 + i * 34} fontSize="12" fill={w.c}>{w.t}</text>
                </g>
            ))}
        </svg>
    );
}

function Breakers() {
    return (
        <svg viewBox="0 0 320 160" role="img" aria-label="protection">
            <rect x="50" y="40" width="70" height="70" rx="10" fill="none" stroke={P.gold} strokeWidth="1.8" />
            <path d="M70 75 l30 -14" stroke={P.cream} strokeWidth="2" />
            <circle cx="70" cy="75" r="3" fill={P.cream} />
            <text x="85" y="132" textAnchor="middle" fontSize="11" fill={P.gold2}>différentiel</text>
            <rect x="200" y="46" width="70" height="58" rx="8" fill="none" stroke={P.teal} strokeWidth="1.8" />
            <line x1="235" y1="46" x2="235" y2="104" stroke={P.teal} strokeWidth="2" />
            <text x="235" y="132" textAnchor="middle" fontSize="11" fill={P.teal}>fusible</text>
        </svg>
    );
}

function Earth() {
    return (
        <svg viewBox="0 0 320 160" role="img" aria-label="earth">
            <rect x="60" y="36" width="80" height="60" rx="8" fill="none" stroke={P.cream} strokeWidth="1.6" />
            <line x1="140" y1="66" x2="210" y2="66" stroke={P.gold} strokeWidth="2" />
            <line x1="210" y1="66" x2="210" y2="120" stroke={P.teal} strokeWidth="2" />
            <line x1="188" y1="120" x2="232" y2="120" stroke={P.teal} strokeWidth="2" />
            <line x1="196" y1="128" x2="224" y2="128" stroke={P.teal} strokeWidth="2" />
            <line x1="204" y1="136" x2="216" y2="136" stroke={P.teal} strokeWidth="2" />
            <text x="100" y="112" textAnchor="middle" fontSize="11" fill={P.gold2}>masse</text>
        </svg>
    );
}

function Colours() {
    const rows = [
        { c: '#b5651d', t: 'phase' },
        { c: '#2f6f9f', t: 'neutre' },
        { c: '#3f8f4f', t: 'terre' },
    ];
    return (
        <svg viewBox="0 0 320 160" role="img" aria-label="wire colours">
            {rows.map((r, i) => (
                <g key={r.t}>
                    <rect x="46" y={28 + i * 40} width="46" height="24" rx="6" fill={r.c} />
                    <text x="108" y={45 + i * 40} fontSize="12" fill={P.cream}>{r.t}</text>
                </g>
            ))}
        </svg>
    );
}

export const p3Figures: Record<number, React.ReactNode> = {
    0: <F index={0}><Socket /></F>,
    1: <F index={1}><Wires /></F>,
    2: <F index={2}><Colours /></F>,
    3: <F index={3}><Breakers /></F>,
    4: <F index={4}><Earth /></F>,
};
