import React from 'react';
import { useI18n } from '../i18n';
import { Card, P } from './figures-kit';

const cap = {
    ar: [
        'العدسة جسم شفاف محدود بسطحين كرويين: مجمعة أسمك في وسطها، أو مفرقة أرق في وسطها.',
        'المركز البصري O، والمحور البصري عمودي على العدسة ومارّ بـ O، والأشعة المارة بـ O لا تنحرف.',
        'البؤرة F تتجمع فيها الأشعة الواردة الموازية للمحور في العدسة المجمعة، والمسافة f = OF.',
        'لإنشاء الصورة نرسم شعاعاً موازياً للمحور يخرج ماراً بالبؤرة، وآخر ماراً بالمركز البصري.',
        'الجسم أبعد من البؤرة: صورة حقيقية مقلوبة تُستقبل على شاشة.',
    ],
    fr: [
        'Une lentille est limitée par deux surfaces sphériques : convergente (épaisse au centre) ou divergente.',
        'Le centre optique O ; l’axe optique passe par O et un rayon par O n’est pas dévié.',
        'Le foyer F reçoit les rayons parallèles à l’axe ; la distance focale est f = OF.',
        'Pour construire l’image : un rayon parallèle à l’axe sort par F, un autre passe par O.',
        'Objet au-delà du foyer : image réelle, renversée, reçue sur un écran.',
    ],
    en: [
        'A lens is bounded by two spherical surfaces: converging (thicker in the middle) or diverging.',
        'The optical centre O; the optical axis passes through O and a ray through O is not bent.',
        'The focus F collects rays parallel to the axis; the focal length is f = OF.',
        'To build the image: one ray parallel to the axis leaves through F, another through O.',
        'Object beyond the focus: a real, inverted image caught on a screen.',
    ],
};

function F({ index, children }: { index: number; children: React.ReactNode }) {
    const { lang } = useI18n();
    const lines = cap[lang] ?? cap.ar;
    return <Card caption={lines[index]}>{children}</Card>;
}

function Lens({ diverging = false, rays = false, image = false }: { diverging?: boolean; rays?: boolean; image?: boolean }) {
    const cx = 160;
    const h = diverging ? 46 : 52;
    const w = diverging ? 10 : 16;
    return (
        <svg viewBox="0 0 320 170" role="img" aria-label="lens">
            <line x1="20" y1="85" x2="300" y2="85" stroke={P.dim} strokeWidth="1.2" strokeDasharray="6 4" />
            <path
                d={diverging
                    ? `M${cx - w} 85 Q${cx} ${85 - h} ${cx - w} ${85} Q${cx} ${85 + h} ${cx - w} 85`
                    : `M${cx} ${85 - h} Q${cx + w} 85 ${cx} ${85 + h} Q${cx - w} 85 ${cx} ${85 - h}`}
                fill="none"
                stroke={P.gold}
                strokeWidth="1.8"
            />
            <circle cx={cx} cy="85" r="3" fill={P.gold2} />
            <text x={cx - 4} y="104" fontSize="11" fill={P.gold2}>O</text>
            {!diverging && (
                <>
                    <circle cx={cx + 60} cy="85" r="3" fill={P.teal} />
                    <text x={cx + 56} y="104" fontSize="11" fill={P.teal}>F</text>
                </>
            )}
            {rays && (
                <>
                    <line x1="30" y1="40" x2={cx} y2="40" stroke={P.cream} strokeWidth="1.4" />
                    <line x1={cx} y1="40" x2={cx + 60} y2="85" stroke={P.cream} strokeWidth="1.4" />
                    <line x1={cx + 60} y1="85" x2="300" y2="140" stroke={P.cream} strokeWidth="1.4" />
                    <line x1="30" y1="60" x2="300" y2="112" stroke={P.teal} strokeWidth="1.2" strokeDasharray="4 3" />
                </>
            )}
            {image && <polygon points={`${cx + 60},85 ${cx + 90},120 ${cx + 30},120`} fill="none" stroke={P.gold2} strokeWidth="1.6" />}
        </svg>
    );
}

export const p6Figures: Record<number, React.ReactNode> = {
    0: <F index={0}><Lens /></F>,
    1: <F index={1}><Lens diverging /></F>,
    2: <F index={2}><Lens rays /></F>,
    3: <F index={3}><Lens rays image /></F>,
    4: <F index={4}><Lens rays image /></F>,
};
