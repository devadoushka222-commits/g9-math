import React from 'react';
import { useI18n } from '../i18n';
import { Card, P } from './figures-kit';

const cap = {
    ar: [
        'خاصية طاليس: مستقيم يوازي ضلعاً يقطع الضلعين الآخرين بنسب متساوية.',
        'في المثلث ABC مع M على [AB] و N على [AC] و (MN) ∥ (BC): AM/AB = AN/AC = MN/BC.',
        'عكس الخاصية: إذا تساوت نسبتا الضلعين من الرأس، فالمستقيم يوازي الضلع الثالث.',
        'لحساب طول مجهول نكتب التناسب ونضرب تبادلياً.',
        'ترتيب النقاط شرط: إذا كانت M خارج القطعة [AB] تغيّر الوضع.',
    ],
    fr: [
        'Thalès : une parallèle à un côté coupe les deux autres côtés dans le même rapport.',
        'Dans ABC avec M sur [AB], N sur [AC] et (MN) ∥ (BC) : AM/AB = AN/AC = MN/BC.',
        'La réciproque : si les deux rapports depuis le sommet sont égaux, la droite est parallèle.',
        'Pour une longueur inconnue, on écrit la proportion et on fait le produit en croix.',
        'L’ordre des points compte : si M est hors du segment [AB], la configuration change.',
    ],
    en: [
        'Thales: a line parallel to one side cuts the other two sides in the same ratio.',
        'In ABC with M on [AB], N on [AC] and (MN) ∥ (BC): AM/AB = AN/AC = MN/BC.',
        'The converse: if the two ratios from the vertex are equal, the line is parallel.',
        'For an unknown length, write the proportion and cross-multiply.',
        'The order of the points matters: if M is outside [AB], the figure changes.',
    ],
};

function F({ index, children }: { index: number; children: React.ReactNode }) {
    const { lang } = useI18n();
    const lines = cap[lang] ?? cap.ar;
    return <Card caption={lines[index]}>{children}</Card>;
}

function Thales({ labels = ['', '', ''], outside = false }: { labels?: [string, string, string]; outside?: boolean }) {
    const A = { x: 158, y: 26 };
    const B = { x: 44, y: 158 };
    const Cc = { x: 278, y: 158 };
    const t = outside ? 1.35 : 0.52;
    const M = { x: A.x + (B.x - A.x) * t, y: A.y + (B.y - A.y) * t };
    const N = { x: A.x + (Cc.x - A.x) * t, y: A.y + (Cc.y - A.y) * t };
    return (
        <svg viewBox="0 0 320 190" role="img" aria-label="thales">
            <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${Cc.x},${Cc.y}`} fill="none" stroke={P.cream} strokeWidth="1.8" />
            <line x1={M.x} y1={M.y} x2={N.x} y2={N.y} stroke={P.gold} strokeWidth="1.8" strokeDasharray={outside ? '5 3' : undefined} />
            <circle cx={M.x} cy={M.y} r="3.4" fill={P.gold2} />
            <circle cx={N.x} cy={N.y} r="3.4" fill={P.gold2} />
            <text x={A.x + 6} y={A.y + 4} fontSize="12" fill={P.gold2}>A</text>
            <text x={B.x - 16} y={B.y + 6} fontSize="12" fill={P.gold2}>B</text>
            <text x={Cc.x + 4} y={Cc.y + 6} fontSize="12" fill={P.gold2}>C</text>
            <text x={M.x - 18} y={M.y + 2} fontSize="12" fill={P.cream}>M</text>
            <text x={N.x + 4} y={N.y + 2} fontSize="12" fill={P.cream}>N</text>
            <text x={(M.x + N.x) / 2} y={(M.y + N.y) / 2 - 6} textAnchor="middle" fontSize="11" fill={P.teal}>{labels[0]}</text>
            <text x={(A.x + M.x) / 2 - 14} y={(A.y + M.y) / 2} fontSize="10" fill={P.dim}>{labels[1]}</text>
            <text x={(A.x + N.x) / 2 + 6} y={(A.y + N.y) / 2} fontSize="10" fill={P.dim}>{labels[2]}</text>
        </svg>
    );
}

export const m6Figures: Record<number, React.ReactNode> = {
    0: <F index={0}><Thales /></F>,
    1: <F index={1}><Thales labels={['MN', 'AM', 'AN']} /></F>,
    2: <F index={2}><Thales labels={['∥ ?', 'AM/AB', 'AN/AC']} /></F>,
    3: <F index={3}><Thales labels={['4', '3', '?']} /></F>,
    4: <F index={4}><Thales outside labels={['MN', 'M hors', '']} /></F>,
};
