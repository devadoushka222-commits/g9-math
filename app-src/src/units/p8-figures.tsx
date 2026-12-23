import React from 'react';
import { useI18n } from '../i18n';
import { Card, P } from './figures-kit';

const cap = {
    ar: [
        'الجسم في توازن إذا كانت محصلة القوى معدومة، فيبقى ساكناً أو يتحرك بانتظام.',
        'قوتان متوازنتان: الحامل نفسه، الشدتان متساويتان، والجهتان متعاكستان.',
        'إذا كانتا في جهتين متعاكستين فالمحصلة R = |F1 − F2| وجهتها جهة الأكبر.',
        'مركز الثقل G نقطة تأثير الوزن، وفي الجسم المتجانس هو مركز تماثله.',
        'الجسم المعلّق يكون في توازن عندما يمر الحامل العمودي بنقطة التعليق بمركز ثقله.',
    ],
    fr: [
        'Un corps est en équilibre si la résultante des forces est nulle.',
        'Deux forces se compensent : même support, mêmes intensités, sens opposés.',
        'Sur le même support et sens opposés : R = |F1 − F2|, du côté de la plus grande.',
        'Le centre de gravité G est le point d’application du poids.',
        'Un corps suspendu est en équilibre quand la verticale de suspension passe par G.',
    ],
    en: [
        'A body is in equilibrium when the resultant force is zero.',
        'Two forces balance: same line, equal magnitudes, opposite senses.',
        'On the same line with opposite senses: R = |F1 − F2|, towards the larger.',
        'The centre of gravity G is where the weight acts.',
        'A suspended body is in equilibrium when the vertical through the point of suspension passes G.',
    ],
};

function F({ index, children }: { index: number; children: React.ReactNode }) {
    const { lang } = useI18n();
    const lines = cap[lang] ?? cap.ar;
    return <Card caption={lines[index]}>{children}</Card>;
}

function Two({ equal = true, sameSide = false, label }: { equal?: boolean; sameSide?: boolean; label?: string }) {
    const l = 90;
    const r = equal ? 90 : 55;
    return (
        <svg viewBox="0 0 320 150" role="img" aria-label="two forces">
            <rect x="130" y="55" width="60" height="40" rx="6" fill="none" stroke={P.cream} strokeWidth="1.5" />
            <line x1="160" y1="75" x2={160 - l} y2="75" stroke={P.gold} strokeWidth="2.4" />
            <polygon points={`${160 - l},75 ${160 - l + 12},68 ${160 - l + 12},82`} fill={P.gold} />
            {sameSide ? (
                <>
                    <line x1="160" y1="75" x2={160 + r} y2="75" stroke={P.teal} strokeWidth="2.4" />
                    <polygon points={`${160 + r},75 ${160 + r - 12},68 ${160 + r - 12},82`} fill={P.teal} />
                </>
            ) : (
                <>
                    <line x1="160" y1="75" x2={160 + r} y2="75" stroke={P.teal} strokeWidth="2.4" />
                    <polygon points={`${160 + r},75 ${160 + r - 12},68 ${160 + r - 12},82`} fill={P.teal} />
                </>
            )}
            <text x={160 - l - 4} y="66" textAnchor="end" fontSize="11" fill={P.gold2}>F1</text>
            <text x={160 + r + 4} y="66" fontSize="11" fill={P.teal}>F2</text>
            {label && <text x="160" y="132" textAnchor="middle" fontSize="12" fill={P.gold2}>{label}</text>}
        </svg>
    );
}

function Gravity() {
    return (
        <svg viewBox="0 0 320 160" role="img" aria-label="gravity">
            <rect x="110" y="30" width="100" height="70" rx="8" fill="none" stroke={P.cream} strokeWidth="1.5" />
            <circle cx="160" cy="65" r="4.5" fill={P.gold2} />
            <text x="170" y="62" fontSize="12" fill={P.gold2}>G</text>
            <line x1="160" y1="65" x2="160" y2="140" stroke={P.gold} strokeWidth="2.4" />
            <polygon points="160,140 153,128 167,128" fill={P.gold} />
        </svg>
    );
}

function Suspended() {
    return (
        <svg viewBox="0 0 320 170" role="img" aria-label="suspended">
            <line x1="60" y1="24" x2="260" y2="24" stroke={P.dim} strokeWidth="2" />
            <line x1="160" y1="24" x2="160" y2="70" stroke={P.cream} strokeWidth="1.6" />
            <polygon points="120,70 200,70 200,130 120,130" fill="none" stroke={P.gold} strokeWidth="1.6" />
            <circle cx="160" cy="106" r="4.5" fill={P.gold2} />
            <text x="170" y="102" fontSize="12" fill={P.gold2}>G</text>
            <line x1="160" y1="106" x2="160" y2="150" stroke={P.teal} strokeWidth="1.2" strokeDasharray="5 3" />
        </svg>
    );
}

export const p8Figures: Record<number, React.ReactNode> = {
    0: <F index={0}><Two /></F>,
    1: <F index={1}><Two label="F1 + F2 = 0" /></F>,
    2: <F index={2}><Two equal={false} sameSide /></F>,
    3: <F index={3}><Gravity /></F>,
    4: <F index={4}><Suspended /></F>,
};
