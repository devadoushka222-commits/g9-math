import React from 'react';
import { useI18n } from '../i18n';
import { Card, Coord, P } from './figures-kit';

const cap = {
    ar: [
        'الشعاع له مبدأ ونهاية، ويوصف بالاتجاه والجهة والطول.',
        'شعاعان متساويان إذا اتحدا في الطول والاتجاه والجهة، ولو اختلف موضعهما.',
        'الانسحاب ينقل كل نقطة بالشعاع نفسه، فلا يغيّر الأطوال ولا التوازي ولا الزوايا.',
        'علاقة شال: AB + BC = AC، فتُحذف النقطة المشتركة.',
        'إحداثيا الشعاع AB هما (xB − xA ; yB − yA)، وصورة M هي M′ (x + a ; y + b).',
    ],
    fr: [
        'Un vecteur a une origine et une extrémité : direction, sens et longueur.',
        'Deux vecteurs sont égaux s’ils ont même longueur, même direction et même sens.',
        'La translation déplace chaque point du même vecteur : longueurs, parallélisme et angles conservés.',
        'Relation de Chasles : AB + BC = AC, le point commun disparaît.',
        'Coordonnées de AB : (xB − xA ; yB − yA) ; l’image de M est M′(x + a ; y + b).',
    ],
    en: [
        'A vector has a start and an end: direction, sense and length.',
        'Two vectors are equal when they share length, direction and sense, wherever they sit.',
        'A translation moves every point by the same vector, keeping lengths, parallels and angles.',
        'Chasles: AB + BC = AC, the shared point disappears.',
        'Coordinates of AB: (xB − xA ; yB − yA); the image of M is M′(x + a ; y + b).',
    ],
};

function F({ index, children }: { index: number; children: React.ReactNode }) {
    const { lang } = useI18n();
    const lines = cap[lang] ?? cap.ar;
    return <Card caption={lines[index]}>{children}</Card>;
}

function Arrow({ x1, y1, x2, y2, color = P.gold }: { x1: number; y1: number; x2: number; y2: number; color?: string }) {
    const a = Math.atan2(y2 - y1, x2 - x1);
    const L = 9;
    const p1 = `${x2 - L * Math.cos(a - 0.4)},${y2 - L * Math.sin(a - 0.4)}`;
    const p2 = `${x2 - L * Math.cos(a + 0.4)},${y2 - L * Math.sin(a + 0.4)}`;
    return (
        <g>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="1.9" />
            <polygon points={`${x2},${y2} ${p1} ${p2}`} fill={color} />
        </g>
    );
}

function Vec() {
    return (
        <svg viewBox="0 0 320 160" role="img" aria-label="vector">
            <Arrow x1={60} y1={110} x2={180} y2={50} />
            <circle cx="60" cy="110" r="3.4" fill={P.gold2} />
            <circle cx="180" cy="50" r="3.4" fill={P.gold2} />
            <text x="46" y="126" fontSize="12" fill={P.gold2}>A</text>
            <text x="186" y="44" fontSize="12" fill={P.gold2}>B</text>
        </svg>
    );
}

function EqualVectors() {
    return (
        <svg viewBox="0 0 320 160" role="img" aria-label="equal vectors">
            <Arrow x1={40} y1={120} x2={140} y2={70} />
            <Arrow x1={160} y1={130} x2={260} y2={80} color={P.teal} />
            <text x="26" y="136" fontSize="11" fill={P.gold2}>A</text>
            <text x="146" y="64" fontSize="11" fill={P.gold2}>B</text>
            <text x="150" y="146" fontSize="11" fill={P.teal}>C</text>
            <text x="266" y="94" fontSize="11" fill={P.teal}>D</text>
        </svg>
    );
}

function Chasles() {
    return (
        <svg viewBox="0 0 320 160" role="img" aria-label="chasles">
            <Arrow x1={40} y1={120} x2={160} y2={120} />
            <Arrow x1={160} y1={120} x2={270} y2={120} color={P.teal} />
            <Arrow x1={40} y1={140} x2={270} y2={140} color={P.gold2} />
            <text x="34" y="112" fontSize="11" fill={P.gold2}>A</text>
            <text x="156" y="112" fontSize="11" fill={P.cream}>B</text>
            <text x="274" y="112" fontSize="11" fill={P.teal}>C</text>
        </svg>
    );
}

function Translated() {
    return (
        <svg viewBox="0 0 320 170" role="img" aria-label="translation">
            <polygon points="40,130 90,130 40,90" fill="none" stroke={P.cream} strokeWidth="1.6" />
            <polygon points="160,140 210,140 160,100" fill="none" stroke={P.gold} strokeWidth="1.6" />
            <Arrow x1={95} y1={95} x2={155} y2={105} color={P.gold2} />
        </svg>
    );
}

export const m10Figures: Record<number, React.ReactNode> = {
    0: <F index={0}><Vec /></F>,
    1: <F index={1}><EqualVectors /></F>,
    2: <F index={2}><Translated /></F>,
    3: <F index={3}><Chasles /></F>,
    4: <F index={4}><Coord points={[{ x: 1, y: 1, label: 'A' }, { x: 4, y: 3, label: 'B' }]} xRange={[0, 5]} yRange={[0, 4]} /></F>,
};
