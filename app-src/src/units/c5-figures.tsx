import React from 'react';
import { useI18n } from '../i18n';
import { Card, P } from './figures-kit';

const cap = {
    ar: [
        'الهيدروكربون من الكربون والهيدروجين فقط، والكربون رباعي التكافؤ.',
        'السلسلة في الهيدروكربون الأليفاتي مفتوحة غير حلقية.',
        'الكان مشبع كل روابطه بسيطة، وصيغته CnH2n+2.',
        'الألكين فيه رابطة مزدوجة C=C، والألكاين رابطة ثلاثية C≡C.',
        'الاحتراق التام يعطي CO2 و H2O، وغير التام يعطي CO والفحم.',
    ],
    fr: [
        'Un hydrocarbure ne contient que C et H ; le carbone est tétravalent.',
        'La chaîne aliphatique est ouverte, non cyclique.',
        'Un alcane est saturé : liaisons simples, formule CnH2n+2.',
        'Un alcène a une double liaison C=C, un alcyne une triple C≡C.',
        'La combustion complète donne CO2 et H2O ; incomplète, CO et carbone.',
    ],
    en: [
        'A hydrocarbon holds only C and H; carbon is tetravalent.',
        'The aliphatic chain is open, not a ring.',
        'An alkane is saturated: single bonds, formula CnH2n+2.',
        'An alkene has a double bond C=C, an alkyne a triple C≡C.',
        'Complete combustion gives CO2 and H2O; incomplete gives CO and soot.',
    ],
};

function F({ index, children }: { index: number; children: React.ReactNode }) {
    const { lang } = useI18n();
    const lines = cap[lang] ?? cap.ar;
    return <Card caption={lines[index]}>{children}</Card>;
}

function Tetra() {
    const arms = [[0, -1], [0, 1], [-1, 0], [1, 0]];
    return (
        <svg viewBox="0 0 320 160" role="img" aria-label="carbon">
            <circle cx="160" cy="80" r="18" fill="none" stroke={P.gold} strokeWidth="1.8" />
            <text x="160" y="85" textAnchor="middle" fontSize="13" fill={P.gold2}>C</text>
            {arms.map(([dx, dy], i) => (
                <line key={i} x1={160 + dx * 20} y1={80 + dy * 20} x2={160 + dx * 52} y2={80 + dy * 52} stroke={P.cream} strokeWidth="1.6" />
            ))}
            {arms.map(([dx, dy], i) => (
                <text key={i} x={160 + dx * 62} y={80 + dy * 62 + 4} textAnchor="middle" fontSize="11" fill={P.dim}>H</text>
            ))}
        </svg>
    );
}

function Chain({ bonds = 1 }: { bonds?: number }) {
    const pts = [
        { x: 60, y: 100 },
        { x: 110, y: 60 },
        { x: 160, y: 100 },
        { x: 210, y: 60 },
        { x: 260, y: 100 },
    ];
    return (
        <svg viewBox="0 0 320 160" role="img" aria-label="chain">
            {pts.slice(0, -1).map((pt, i) => {
                const nx = pts[i + 1];
                const multi = i === 1 && bonds > 1;
                return (
                    <g key={i}>
                        <line x1={pt.x} y1={pt.y} x2={nx.x} y2={nx.y} stroke={multi ? P.gold2 : P.cream} strokeWidth={multi ? 2.4 : 1.6} />
                        {multi && <line x1={pt.x} y1={pt.y + 6} x2={nx.x} y2={nx.y + 6} stroke={P.gold2} strokeWidth="2" />}
                        {bonds > 2 && multi && <line x1={pt.x} y1={pt.y + 12} x2={nx.x} y2={nx.y + 12} stroke={P.gold2} strokeWidth="2" />}
                    </g>
                );
            })}
            {pts.map((pt, i) => (
                <circle key={i} cx={pt.x} cy={pt.y} r="4" fill={P.gold} />
            ))}
            {bonds > 1 && <text x="135" y="40" fontSize="11" fill={P.gold2}>{bonds === 2 ? 'C = C' : 'C triple C'}</text>}
        </svg>
    );
}

export const c5Figures: Record<number, React.ReactNode> = {
    0: <F index={0}><Tetra /></F>,
    1: <F index={1}><Chain /></F>,
    2: <F index={2}><Chain /></F>,
    3: <F index={3}><Chain bonds={2} /></F>,
    4: <F index={4}><Chain bonds={3} /></F>,
};
