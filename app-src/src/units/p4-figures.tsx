import React from 'react';
import { useI18n } from '../i18n';
import { Card, Coord, P } from './figures-kit';

const cap = {
    ar: [
        'الناقل الأومي مقاومته ثابتة مهما تغيّر التوتر بين طرفيه.',
        'قانون أوم: U = R × I، ومنه نحسب أي مقدار إذا عرفنا الاثنين الآخرين.',
        'مميزة الناقل الأومي مستقيم يمر بالمبدأ وميله هو المقاومة.',
        'على التسلسل نجمع المقاومات، وعلى التوازي نجمع مقلوباتها.',
        'المقاومة تزيد مع الطول وتنقص إذا كبر المقطع.',
    ],
    fr: [
        'Un conducteur ohmique garde la même résistance quelle que soit la tension.',
        'Loi d’Ohm : U = R × I, d’où l’on tire la grandeur inconnue.',
        'La caractéristique est une droite passant par l’origine, de pente R.',
        'En série on additionne les résistances ; en dérivation, les inverses.',
        'La résistance croît avec la longueur et décroît avec la section.',
    ],
    en: [
        'An ohmic conductor keeps the same resistance whatever the voltage.',
        'Ohm’s law: U = R × I, which gives the unknown quantity.',
        'Its characteristic is a straight line through the origin, slope R.',
        'In series resistances add; in parallel their inverses add.',
        'Resistance grows with length and falls with a larger cross-section.',
    ],
};

function F({ index, children }: { index: number; children: React.ReactNode }) {
    const { lang } = useI18n();
    const lines = cap[lang] ?? cap.ar;
    return <Card caption={lines[index]}>{children}</Card>;
}

function Resistors({ parallel = false }: { parallel?: boolean }) {
    return (
        <svg viewBox="0 0 320 140" role="img" aria-label="resistors">
            <line x1="30" y1="40" x2="290" y2="40" stroke={P.cream} strokeWidth="1.6" />
            <line x1="30" y1="100" x2="290" y2="100" stroke={P.cream} strokeWidth="1.6" />
            {parallel ? (
                <>
                    <rect x="110" y="52" width="20" height="36" rx="4" fill="none" stroke={P.gold} strokeWidth="1.6" />
                    <rect x="190" y="52" width="20" height="36" rx="4" fill="none" stroke={P.teal} strokeWidth="1.6" />
                    <line x1="120" y1="40" x2="120" y2="52" stroke={P.cream} strokeWidth="1.4" />
                    <line x1="120" y1="88" x2="120" y2="100" stroke={P.cream} strokeWidth="1.4" />
                    <line x1="200" y1="40" x2="200" y2="52" stroke={P.cream} strokeWidth="1.4" />
                    <line x1="200" y1="88" x2="200" y2="100" stroke={P.cream} strokeWidth="1.4" />
                    <text x="120" y="126" textAnchor="middle" fontSize="11" fill={P.gold2}>R1</text>
                    <text x="200" y="126" textAnchor="middle" fontSize="11" fill={P.teal}>R2</text>
                </>
            ) : (
                <>
                    <rect x="100" y="30" width="40" height="20" rx="4" fill="none" stroke={P.gold} strokeWidth="1.6" />
                    <rect x="180" y="30" width="40" height="20" rx="4" fill="none" stroke={P.teal} strokeWidth="1.6" />
                    <text x="120" y="20" textAnchor="middle" fontSize="11" fill={P.gold2}>R1</text>
                    <text x="200" y="20" textAnchor="middle" fontSize="11" fill={P.teal}>R2</text>
                    <text x="160" y="126" textAnchor="middle" fontSize="12" fill={P.cream}>R = R1 + R2</text>
                </>
            )}
        </svg>
    );
}

export const p4Figures: Record<number, React.ReactNode> = {
    0: <F index={0}><Coord line={{ m: 2, p: 0 }} points={[{ x: 2, y: 4, label: 'U = R I' }]} xRange={[0, 5]} yRange={[0, 10]} /></F>,
    1: <F index={1}><Coord line={{ m: 2, p: 0 }} points={[{ x: 3, y: 6, label: '(I ; U)' }]} xRange={[0, 5]} yRange={[0, 10]} /></F>,
    2: <F index={2}><Coord line={{ m: 3, p: 0 }} points={[{ x: 1, y: 3, label: 'pente = R', color: P.teal }]} xRange={[0, 4]} yRange={[0, 12]} /></F>,
    3: <F index={3}><Resistors /></F>,
    4: <F index={4}><Resistors parallel /></F>,
};
