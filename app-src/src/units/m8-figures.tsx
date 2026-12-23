import React from 'react';
import { useI18n } from '../i18n';
import { Card, Coord, Triangle, P } from './figures-kit';

const cap = {
    ar: [
        'النسب المثلثية تربط زاوية حادة في مثلث قائم بأطوال أضلاعه.',
        'الوتر أطول ضلع ويقابل الزاوية القائمة؛ والمقابل للزاوية هو الضلع الذي لا يمر برأسها.',
        'sin = المقابل/الوتر، cos = المجاور/الوتر، tan = المقابل/المجاور.',
        'مهما كبر المثلث أو صغر تبقى النسب نفسها لأنها تعتمد على الزاوية وحدها: sin²α + cos²α = 1.',
        'في المعلم، ظل الزاوية التي يصنعها مستقيم مع محور الفواصل يساوي ميل المستقيم.',
    ],
    fr: [
        'Les rapports trigonométriques relient un angle aigu d’un triangle rectangle à ses côtés.',
        'L’hypoténuse est le plus grand côté, opposé à l’angle droit ; le côté opposé ne passe pas par le sommet.',
        'sin = opposé/hypoténuse, cos = adjacent/hypoténuse, tan = opposé/adjacent.',
        'Les rapports ne changent pas avec la taille du triangle : sin²α + cos²α = 1.',
        'Dans un repère, la tangente de l’angle d’une droite avec l’axe des abscisses est son coefficient.',
    ],
    en: [
        'Trigonometric ratios link an acute angle of a right triangle to its sides.',
        'The hypotenuse is the longest side, opposite the right angle; the opposite side misses the vertex.',
        'sin = opposite/hypotenuse, cos = adjacent/hypotenuse, tan = opposite/adjacent.',
        'The ratios do not change with the size of the triangle: sin²α + cos²α = 1.',
        'In a coordinate system, the tangent of the angle a line makes with the x-axis is its gradient.',
    ],
};

function F({ index, children }: { index: number; children: React.ReactNode }) {
    const { lang } = useI18n();
    const lines = cap[lang] ?? cap.ar;
    return <Card caption={lines[index]}>{children}</Card>;
}

function Alpha() {
    return (
        <svg viewBox="0 0 320 190" role="img" aria-label="angle alpha">
            <polygon points="60,150 250,150 60,40" fill="none" stroke={P.cream} strokeWidth="1.8" />
            <path d="M60 150 h14 v-14" fill="none" stroke={P.gold} strokeWidth="1.4" />
            <path d="M232 150 a18 18 0 0 0 -16 -9" fill="none" stroke={P.gold2} strokeWidth="1.6" />
            <text x="226" y="138" fontSize="13" fill={P.gold2}>α</text>
            <text x="44" y="166" fontSize="12" fill={P.gold2}>A</text>
            <text x="254" y="166" fontSize="12" fill={P.gold2}>B</text>
            <text x="46" y="36" fontSize="12" fill={P.gold2}>C</text>
            <text x="156" y="166" textAnchor="middle" fontSize="10" fill={P.dim}>AB</text>
            <text x="168" y="88" fontSize="10" fill={P.dim}>BC</text>
            <text x="42" y="98" fontSize="10" fill={P.dim}>AC</text>
        </svg>
    );
}

export const m8Figures: Record<number, React.ReactNode> = {
    0: <F index={0}><Alpha /></F>,
    1: <F index={1}><Triangle right labels={['المجاور', 'الوتر', 'المقابل']} /></F>,
    2: <F index={2}><Alpha /></F>,
    3: <F index={3}><Coord line={{ m: 1, p: 0 }} points={[{ x: 2, y: 2, label: 'α = 45°' }]} xRange={[0, 4]} yRange={[0, 4]} /></F>,
    4: <F index={4}><Coord line={{ m: 1, p: 0 }} points={[{ x: 3, y: 3, label: 'tan = m = 1', color: P.teal }]} xRange={[0, 4]} yRange={[0, 4]} /></F>,
};
