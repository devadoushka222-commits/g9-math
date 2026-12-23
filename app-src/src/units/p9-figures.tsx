import React from 'react';
import { useI18n } from '../i18n';
import { Card, P } from './figures-kit';

const cap = {
    ar: [
        'الجسم المغمور يتلقّى من السائل قوة شاقولية نحو الأعلى: دفع أرخميدس.',
        'F = ρ × V × g، أي كثافة السائل وحجم الجزء المغمور.',
        'الحجم المزاح من السائل يساوي حجم الجزء المغمور.',
        'الوزن الظاهري = الوزن الحقيقي − الدفع، فيبدو الجسم أخف.',
        'إذا كان الدفع أكبر من الوزن طفا، وإلا غرق.',
    ],
    fr: [
        'Un corps immergé reçoit une force verticale vers le haut : la poussée d’Archimède.',
        'F = ρ × V × g : masse volumique du liquide et volume immergé.',
        'Le volume déplacé égale le volume de la partie immergée.',
        'Poids apparent = poids réel − poussée : le corps paraît plus léger.',
        'Poussée plus grande que le poids : il flotte ; sinon il coule.',
    ],
    en: [
        'A submerged body receives an upward vertical force: Archimedes’ thrust.',
        'F = ρ × V × g: the liquid density and the submerged volume.',
        'The displaced volume equals the submerged volume.',
        'Apparent weight = real weight − thrust, so it feels lighter.',
        'Thrust larger than weight: it floats; otherwise it sinks.',
    ],
};

function F({ index, children }: { index: number; children: React.ReactNode }) {
    const { lang } = useI18n();
    const lines = cap[lang] ?? cap.ar;
    return <Card caption={lines[index]}>{children}</Card>;
}

function Beaker({ label, level = 40, sunk = true }: { label?: string; level?: number; sunk?: boolean }) {
    return (
        <svg viewBox="0 0 320 170" role="img" aria-label="beaker">
            <rect x="90" y="20" width="140" height="120" rx="8" fill="none" stroke={P.dim} strokeWidth="1.6" />
            <rect x="92" y={20 + level} width="136" height={118 - level} fill={P.teal} opacity="0.22" />
            <line x1="92" y1={20 + level} x2="228" y2={20 + level} stroke={P.teal} strokeWidth="1.4" />
            <rect x="140" y={sunk ? 80 : 62} width="40" height="40" rx="5" fill="none" stroke={P.gold} strokeWidth="1.8" />
            <line x1="160" y1={sunk ? 80 : 62} x2="160" y2={sunk ? 50 : 34} stroke={P.gold2} strokeWidth="2.2" />
            <polygon points={sunk ? '160,50 153,62 167,62' : '160,34 153,46 167,46'} fill={P.gold2} />
            <text x="176" y={sunk ? 58 : 42} fontSize="12" fill={P.gold2}>{label ?? 'F'}</text>
        </svg>
    );
}

function FloatSink() {
    return (
        <svg viewBox="0 0 320 170" role="img" aria-label="float or sink">
            <rect x="30" y="30" width="110" height="110" rx="6" fill="none" stroke={P.dim} strokeWidth="1.5" />
            <rect x="32" y="60" width="106" height="78" fill={P.teal} opacity="0.22" />
            <rect x="55" y="42" width="46" height="26" rx="4" fill="none" stroke={P.gold} strokeWidth="1.6" />
            <rect x="180" y="30" width="110" height="110" rx="6" fill="none" stroke={P.dim} strokeWidth="1.5" />
            <rect x="182" y="60" width="106" height="78" fill={P.teal} opacity="0.22" />
            <rect x="210" y="118" width="46" height="20" rx="4" fill="none" stroke={P.red} strokeWidth="1.6" />
            <text x="78" y="160" textAnchor="middle" fontSize="11" fill={P.gold2}>flotte</text>
            <text x="235" y="160" textAnchor="middle" fontSize="11" fill={P.red}>coule</text>
        </svg>
    );
}

export const p9Figures: Record<number, React.ReactNode> = {
    0: <F index={0}><Beaker /></F>,
    1: <F index={1}><Beaker label="F = ρ V g" /></F>,
    2: <F index={2}><Beaker level={30} label="V" /></F>,
    3: <F index={3}><Beaker label="P − F" /></F>,
    4: <F index={4}><FloatSink /></F>,
};
