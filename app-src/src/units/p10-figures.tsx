import React from 'react';
import { useI18n } from '../i18n';
import { Card, P } from './figures-kit';

const cap = {
    ar: [
        'الضغط قوة ضاغطة عمودية على وحدة المساحة، ووحدته الباسكال.',
        'P = F ÷ S: القوة نفسها على مساحة أصغر تعطي ضغطاً أكبر.',
        'داخل السائل الساكن يزيد الضغط مع العمق: P = ρ g h.',
        'في الأوعية المتصلة يستقر السطح في المستوى الأفقي نفسه.',
        'مبدأ باسكال: الضغط ينتقل بتمامه، وهو أساس المكبس الهيدروليكي.',
    ],
    fr: [
        'La pression est une force perpendiculaire par unité de surface, en pascals.',
        'P = F ÷ S : la même force sur une surface plus petite donne plus de pression.',
        'Dans un liquide au repos la pression augmente avec la profondeur : P = ρ g h.',
        'Dans des vases communicants le niveau est le même partout.',
        'Pascal : la pression se transmet intégralement, base de la presse hydraulique.',
    ],
    en: [
        'Pressure is a perpendicular force per unit area, in pascals.',
        'P = F ÷ S: the same force on a smaller area gives more pressure.',
        'In a liquid at rest pressure grows with depth: P = ρ g h.',
        'In communicating vessels the level is the same everywhere.',
        'Pascal: pressure is transmitted whole, the basis of the hydraulic press.',
    ],
};

function F({ index, children }: { index: number; children: React.ReactNode }) {
    const { lang } = useI18n();
    const lines = cap[lang] ?? cap.ar;
    return <Card caption={lines[index]}>{children}</Card>;
}

function Press({ small = false }: { small?: boolean }) {
    const w = small ? 34 : 96;
    const x = 160 - w / 2;
    return (
        <svg viewBox="0 0 320 160" role="img" aria-label="pressure">
            <line x1={x} y1="104" x2={x + w} y2="104" stroke={P.gold} strokeWidth="2.6" />
            <line x1="160" y1="26" x2="160" y2="96" stroke={P.gold2} strokeWidth="2.2" />
            <polygon points="160,96 153,84 167,84" fill={P.gold2} />
            <text x="172" y="46" fontSize="12" fill={P.gold2}>F</text>
            <text x="160" y="130" textAnchor="middle" fontSize="12" fill={P.cream}>S</text>
        </svg>
    );
}

function Depth() {
    return (
        <svg viewBox="0 0 320 170" role="img" aria-label="depth">
            <rect x="80" y="20" width="160" height="130" rx="6" fill="none" stroke={P.dim} strokeWidth="1.5" />
            <rect x="82" y="24" width="156" height="124" fill={P.teal} opacity="0.2" />
            {[40, 70, 100, 130].map((y, i) => (
                <g key={y}>
                    <line x1="82" y1={y} x2={82 + 24 + i * 16} y2={y} stroke={P.gold2} strokeWidth={1.6 + i * 0.5} />
                    <text x={118 + i * 16} y={y - 4} fontSize="10" fill={P.gold2}>{'P' + (i + 1)}</text>
                </g>
            ))}
        </svg>
    );
}

function Communicating() {
    return (
        <svg viewBox="0 0 320 170" role="img" aria-label="communicating vessels">
            <path d="M60 30 v60 h60 v40 h80 v-40 h60 v-60" fill="none" stroke={P.dim} strokeWidth="1.6" />
            <line x1="60" y1="70" x2="120" y2="70" stroke={P.teal} strokeWidth="1.6" />
            <line x1="200" y1="70" x2="260" y2="70" stroke={P.teal} strokeWidth="1.6" />
            <line x1="60" y1="70" x2="260" y2="70" stroke={P.gold} strokeWidth="1" strokeDasharray="6 4" />
        </svg>
    );
}

function Hydraulic() {
    return (
        <svg viewBox="0 0 320 170" role="img" aria-label="hydraulic press">
            <path d="M40 60 h240 v70 h-240 z" fill="none" stroke={P.dim} strokeWidth="1.6" />
            <rect x="52" y="52" width="10" height="26" fill={P.gold} />
            <rect x="218" y="34" width="60" height="30" fill={P.teal} />
            <line x1="57" y1="40" x2="57" y2="52" stroke={P.gold2} strokeWidth="2" />
            <text x="248" y="26" textAnchor="middle" fontSize="11" fill={P.teal}>F</text>
        </svg>
    );
}

export const p10Figures: Record<number, React.ReactNode> = {
    0: <F index={0}><Press /></F>,
    1: <F index={1}><Press small /></F>,
    2: <F index={2}><Depth /></F>,
    3: <F index={3}><Communicating /></F>,
    4: <F index={4}><Hydraulic /></F>,
};
