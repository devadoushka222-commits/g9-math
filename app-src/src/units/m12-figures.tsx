import React from 'react';
import { useI18n } from '../i18n';
import { Card, P } from './figures-kit';

const cap = {
    ar: [
        'مثلثان متشابهان: الشكل نفسه والقياس مختلف، فالزوايا المتناظرة متساوية والأضلاع المتناظرة متناسبة.',
        'نسبة التشابه k هي خارج قسمة ضلع من الثاني على نظيره في الأول، وهي نفسها لكل الأضلاع.',
        'يكفي أن تتساوى زاويتان، أو تتناسب الأضلاع الثلاثة، أو تتساوى زاوية ويُحيط بها ضلعان متناسبان.',
        'نسبة المحيطين تساوي k، ونسبة المساحتين تساوي k².',
        'خاصية طاليس حالة خاصة من التشابه: مستقيم يوازي ضلعاً يكوّن مثلثاً مشابهاً.',
    ],
    fr: [
        'Deux triangles semblables : même forme, tailles différentes ; angles égaux, côtés proportionnels.',
        'Le rapport de similitude k est un côté du second divisé par son homologue du premier.',
        'Il suffit de deux angles égaux, ou de trois côtés proportionnels, ou d’un angle entre deux côtés proportionnels.',
        'Le rapport des périmètres vaut k, celui des aires vaut k².',
        'Thalès est un cas particulier : une parallèle à un côté forme un triangle semblable.',
    ],
    en: [
        'Similar triangles: same shape, different size; matching angles equal, matching sides proportional.',
        'The ratio k is a side of the second over its match in the first, the same for every side.',
        'Two equal angles suffice, or three proportional sides, or one angle between two proportional sides.',
        'The ratio of perimeters is k, the ratio of areas is k².',
        'Thales is a special case: a parallel to one side makes a similar triangle.',
    ],
};

function F({ index, children }: { index: number; children: React.ReactNode }) {
    const { lang } = useI18n();
    const lines = cap[lang] ?? cap.ar;
    return <Card caption={lines[index]}>{children}</Card>;
}

function Pair({ labels = ['', '', ''], angles = false }: { labels?: [string, string, string]; angles?: boolean }) {
    return (
        <svg viewBox="0 0 320 180" role="img" aria-label="similar triangles">
            <polygon points="30,140 110,140 30,80" fill="none" stroke={P.cream} strokeWidth="1.6" />
            <polygon points="170,140 290,140 170,60" fill="none" stroke={P.gold} strokeWidth="1.6" />
            {angles && (
                <>
                    <polygon points="30,140 46,140 30,124" fill={P.teal} opacity="0.85" />
                    <polygon points="170,140 186,140 170,124" fill={P.teal} opacity="0.85" />
                    <polygon points="110,140 96,132 103,124" fill={P.gold2} opacity="0.9" />
                    <polygon points="290,140 272,131 280,122" fill={P.gold2} opacity="0.9" />
                </>
            )}
            <text x="66" y="156" textAnchor="middle" fontSize="10" fill={P.dim}>{labels[0]}</text>
            <text x="226" y="156" textAnchor="middle" fontSize="10" fill={P.dim}>{labels[1]}</text>
            <text x="120" y="52" fontSize="11" fill={P.gold2}>{labels[2]}</text>
        </svg>
    );
}

function Inside() {
    return (
        <svg viewBox="0 0 320 180" role="img" aria-label="thales inside">
            <polygon points="160,26 44,158 278,158" fill="none" stroke={P.cream} strokeWidth="1.6" />
            <line x1="99" y1="95" x2="219" y2="95" stroke={P.gold} strokeWidth="1.8" />
            <text x="160" y="20" textAnchor="middle" fontSize="11" fill={P.gold2}>A</text>
            <text x="30" y="172" fontSize="11" fill={P.gold2}>B</text>
            <text x="284" y="172" fontSize="11" fill={P.gold2}>C</text>
            <text x="88" y="112" fontSize="10" fill={P.teal}>MN ∥ BC</text>
        </svg>
    );
}

export const m12Figures: Record<number, React.ReactNode> = {
    0: <F index={0}><Pair labels={['1', 'k = 2']} /></F>,
    1: <F index={1}><Pair labels={['a', 'k × a', 'k = 2']} /></F>,
    2: <F index={2}><Pair angles labels={['', '', 'angles égaux']} /></F>,
    3: <F index={3}><Pair labels={['P', 'k × P', 'aires × k²']} /></F>,
    4: <F index={4}><Inside /></F>,
};
