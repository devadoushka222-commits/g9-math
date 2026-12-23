import React from 'react';
import { useI18n } from '../i18n';
import { Card, P } from './figures-kit';

const cap = {
    ar: [
        'التوتر المتناوب يغيّر اتجاهه وقيمته دورياً مع الزمن.',
        'الدور T مدة دورة كاملة، والتواتر f عدد الأدوار في الثانية: f = 1/T.',
        'القيمة العظمى أكبر قيمة في الدور، والقيمة المنتجة هي التي يقرأها الفولط متر وهي أصغر.',
        'في لبنان f = 50 Hz فالدور 0.02 s، والقيمة المنتجة 220 V والعظمى نحو 311 V.',
        'على راسم الإشارة نقرأ العظمى من الانحراف العمودي والدور من الأفقي.',
    ],
    fr: [
        'Une tension alternative change de sens et de valeur périodiquement.',
        'La période T est la durée d’un cycle, la fréquence f le nombre de cycles par seconde : f = 1/T.',
        'La valeur maximale est la plus grande du cycle ; la valeur efficace est celle lue au voltmètre.',
        'Au Liban f = 50 Hz donc T = 0,02 s ; 220 V efficaces, environ 311 V maximaux.',
        'À l’oscilloscope, la maximale se lit verticalement et la période horizontalement.',
    ],
    en: [
        'An alternating voltage changes direction and value periodically.',
        'The period T is one full cycle, the frequency f the cycles per second: f = 1/T.',
        'The maximum value is the largest in the cycle; the effective value is what the voltmeter reads.',
        'In Lebanon f = 50 Hz so T = 0.02 s; 220 V effective, about 311 V maximum.',
        'On an oscilloscope the maximum is the vertical deflection, the period the horizontal one.',
    ],
};

function F({ index, children }: { index: number; children: React.ReactNode }) {
    const { lang } = useI18n();
    const lines = cap[lang] ?? cap.ar;
    return <Card caption={lines[index]}>{children}</Card>;
}

function Wave({ period = 80, dashed = false, marks = false }: { period?: number; dashed?: boolean; marks?: boolean }) {
    const pts: string[] = [];
    for (let x = 20; x <= 300; x += 2) {
        const y = 80 - 46 * Math.sin(((x - 20) / period) * 2 * Math.PI);
        pts.push(`${x},${y.toFixed(1)}`);
    }
    return (
        <svg viewBox="0 0 320 160" role="img" aria-label="wave">
            <line x1="20" y1="80" x2="300" y2="80" stroke={P.dim} strokeWidth="1.2" />
            {dashed && <line x1="20" y1="34" x2="300" y2="34" stroke={P.gold2} strokeWidth="1" strokeDasharray="5 4" />}
            {dashed && <line x1="20" y1="126" x2="300" y2="126" stroke={P.gold2} strokeWidth="1" strokeDasharray="5 4" />}
            <polyline points={pts.join(' ')} fill="none" stroke={P.gold} strokeWidth="2" />
            {marks && <line x1="20" y1="80" x2={20 + period} y2="80" stroke={P.teal} strokeWidth="2.4" />}
            {marks && <text x={20 + period / 2} y={100} textAnchor="middle" fontSize="11" fill={P.teal}>T</text>}
            {dashed && <text x="296" y="30" textAnchor="end" fontSize="10" fill={P.gold2}>Umax</text>}
        </svg>
    );
}

export const p2Figures: Record<number, React.ReactNode> = {
    0: <F index={0}><Wave /></F>,
    1: <F index={1}><Wave period={140} marks /></F>,
    2: <F index={2}><Wave dashed /></F>,
    3: <F index={3}><Wave period={100} marks dashed /></F>,
    4: <F index={4}><Wave period={60} marks /></F>,
};
