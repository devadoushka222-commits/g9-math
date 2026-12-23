import React from 'react';
import { useI18n } from '../i18n';
import { Card, Coord, P } from './figures-kit';

const cap = {
    ar: [
        'كل مستقيم غير موازٍ لمحور التراتيب له معادلة تربط x بـ y.',
        'في y = mx + p: m هو الميل (الانحدار) و p ترتيب نقطة التقاطع مع محور التراتيب.',
        'إذا مرّ المستقيم بالمبدأ كان p = 0 وصارت المعادلة y = mx.',
        'الميل من نقطتين: الفرق في الترتيب على الفرق في الفاصلة.',
        'متوازيان: الميل نفسه. متعامدان: حاصل ضرب الميلين −1.',
    ],
    fr: [
        'Toute droite non verticale a une équation qui relie x et y.',
        'Dans y = mx + p : m est le coefficient directeur et p l’ordonnée à l’origine.',
        'Si la droite passe par l’origine, p = 0 et l’équation devient y = mx.',
        'Le coefficient directeur entre deux points : Δy sur Δx.',
        'Parallèles : même coefficient. Perpendiculaires : produit des coefficients = −1.',
    ],
    en: [
        'Every non-vertical line has an equation linking x and y.',
        'In y = mx + p: m is the gradient and p the y-intercept.',
        'If the line goes through the origin then p = 0 and the equation is y = mx.',
        'The gradient between two points is Δy over Δx.',
        'Parallel: same gradient. Perpendicular: the gradients multiply to −1.',
    ],
};

function F({ index, children }: { index: number; children: React.ReactNode }) {
    const { lang } = useI18n();
    const lines = cap[lang] ?? cap.ar;
    return <Card caption={lines[index]}>{children}</Card>;
}

export const m5Figures: Record<number, React.ReactNode> = {
    0: <F index={0}><Coord line={{ m: 1, p: -1 }} xRange={[-2, 6]} yRange={[-2, 6]} /></F>,
    1: <F index={1}><Coord line={{ m: 1, p: 2 }} points={[{ x: 0, y: 2, label: 'p = 2', color: P.gold2 }]} xRange={[-4, 4]} yRange={[-1, 7]} /></F>,
    2: <F index={2}><Coord line={{ m: 2, p: 0 }} points={[{ x: 0, y: 0, label: 'O' }]} xRange={[-2, 4]} yRange={[-2, 8]} /></F>,
    3: <F index={3}><Coord line={{ m: 1, p: -1 }} points={[{ x: 2, y: 1, label: 'A' }, { x: 6, y: 5, label: 'B' }]} xRange={[0, 8]} yRange={[0, 8]} /></F>,
    4: <F index={4}><Coord lines={[{ m: 1, p: 0 }, { m: 1, p: 3, color: P.teal }, { m: -1, p: 1, color: P.gold2 }]} xRange={[-4, 5]} yRange={[-3, 6]} /></F>,
};
