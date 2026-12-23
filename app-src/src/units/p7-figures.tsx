import React from 'react';
import { useI18n } from '../i18n';
import { Card, P } from './figures-kit';

const cap = {
    ar: [
        'الفعل الميكانيكي تأثير جسم على آخر، بالتماس أو عن بعد.',
        'نمذجه شعاع قوة بأربعة عناصر: نقطة التأثير، والحامل، والجهة، والشدة.',
        'شدة القوة تُقاس بالدينامومتر ووحدتها النيوتن.',
        'الوزن فعل عن بعد: P = m × g مع g ≈ 9.8 N/kg، وجهته نحو الأسفل.',
        'نقطة تأثير الوزن هي مركز الثقل G.',
    ],
    fr: [
        'Une action mécanique est l’effet d’un corps sur un autre, par contact ou à distance.',
        'On la modélise par un vecteur force : point d’application, support, sens, intensité.',
        'L’intensité se mesure au dynamomètre, en newtons.',
        'Le poids est une action à distance : P = m × g avec g ≈ 9,8 N/kg, vers le bas.',
        'Le poids s’applique au centre de gravité G.',
    ],
    en: [
        'A mechanical action is one body acting on another, by contact or at a distance.',
        'It is modelled by a force vector: point of application, line, sense, magnitude.',
        'The magnitude is measured with a dynamometer, in newtons.',
        'Weight is an action at a distance: P = m × g with g ≈ 9.8 N/kg, downwards.',
        'Weight acts at the centre of gravity G.',
    ],
};

function F({ index, children }: { index: number; children: React.ReactNode }) {
    const { lang } = useI18n();
    const lines = cap[lang] ?? cap.ar;
    return <Card caption={lines[index]}>{children}</Card>;
}

function Force({ label = 'F', down = false, support = false }: { label?: string; down?: boolean; support?: boolean }) {
    const x1 = 160;
    const y1 = down ? 30 : 130;
    const y2 = down ? 130 : 30;
    return (
        <svg viewBox="0 0 320 160" role="img" aria-label="force">
            <rect x="120" y="60" width="80" height="40" rx="6" fill="none" stroke={P.cream} strokeWidth="1.5" />
            {support && <line x1={x1} y1="16" x2={x1} y2="148" stroke={P.dim} strokeWidth="1" strokeDasharray="6 4" />}
            <line x1={x1} y1={y1} x2={x1} y2={y2} stroke={P.gold} strokeWidth="2.4" />
            <polygon points={down ? `${x1},${y2} ${x1 - 7},${y2 - 12} ${x1 + 7},${y2 - 12}` : `${x1},${y2} ${x1 - 7},${y2 + 12} ${x1 + 7},${y2 + 12}`} fill={P.gold} />
            <circle cx={x1} cy={down ? y1 : y1} r="4" fill={P.gold2} />
            <text x={x1 + 14} y={down ? 90 : 100} fontSize="13" fill={P.gold2}>{label}</text>
        </svg>
    );
}

function Dynamometer() {
    return (
        <svg viewBox="0 0 320 160" role="img" aria-label="dynamometer">
            <rect x="140" y="24" width="34" height="96" rx="6" fill="none" stroke={P.gold} strokeWidth="1.6" />
            {[0, 1, 2, 3, 4].map((i) => (
                <line key={i} x1="140" y1={40 + i * 18} x2="156" y2={40 + i * 18} stroke={P.dim} strokeWidth="1.2" />
            ))}
            <line x1="157" y1="58" x2="180" y2="58" stroke={P.gold2} strokeWidth="2.4" />
            <line x1="157" y1="120" x2="157" y2="146" stroke={P.cream} strokeWidth="1.6" />
            <text x="192" y="62" fontSize="12" fill={P.gold2}>3 N</text>
        </svg>
    );
}

export const p7Figures: Record<number, React.ReactNode> = {
    0: <F index={0}><Force label="F" /></F>,
    1: <F index={1}><Force label="support" support /></F>,
    2: <F index={2}><Dynamometer /></F>,
    3: <F index={3}><Force down label="P = m g" /></F>,
    4: <F index={4}><Force down label="G" /></F>,
};
