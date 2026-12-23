import React from 'react';
import { useI18n } from '../i18n';
import { Card, Coord, P } from './figures-kit';

const cap = {
    ar: [
        'التناسب: إذا تضاعف المقدار الأول تضاعف الثاني بالنسبة نفسها.',
        'نتحقق من التناسب بقسمة كل قيمة في الصف الثاني على التي فوقها.',
        'معامل التناسب k هو هذا الخارج الثابت، وهنا k = 2.',
        'تمثيل y = kx مستقيم يمر بمبدأ المعلم O.',
        'لفحص نقطة نعوّض فاصلتها: إذا خرج الترتيب نفسه فهي تنتمي إلى المستقيم.',
    ],
    fr: [
        'Proportionnalité : si l’une double, l’autre double dans le même rapport.',
        'On vérifie en divisant chaque valeur de la deuxième ligne par celle du dessus.',
        'Le coefficient k est ce quotient constant : ici k = 2.',
        'La représentation de y = kx est une droite qui passe par l’origine O.',
        'Pour tester un point, on remplace x : si on retrouve y, il est sur la droite.',
    ],
    en: [
        'Proportion: if one quantity doubles, the other doubles in the same ratio.',
        'Check it by dividing each value in the second row by the one above it.',
        'The constant k is that fixed quotient: here k = 2.',
        'The graph of y = kx is a straight line through the origin O.',
        'To test a point, substitute its x: if you get its y, it lies on the line.',
    ],
};

function F({ index, children }: { index: number; children: React.ReactNode }) {
    const { lang } = useI18n();
    const lines = cap[lang] ?? cap.ar;
    return <Card caption={lines[index]}>{children}</Card>;
}

export const m4Figures: Record<number, React.ReactNode> = {
    0: <F index={0}><Coord line={{ m: 2, p: 0 }} points={[{ x: 2, y: 4, label: '(2 ; 4)' }]} xRange={[0, 5]} yRange={[0, 10]} /></F>,
    1: <F index={1}><Coord line={{ m: 2, p: 0 }} points={[{ x: 3, y: 6, label: '(3 ; 6)' }]} xRange={[0, 5]} yRange={[0, 10]} /></F>,
    2: <F index={2}><Coord line={{ m: 2, p: 0 }} points={[{ x: 1, y: 2, label: 'k = 2', color: P.gold2 }]} xRange={[0, 5]} yRange={[0, 10]} /></F>,
    3: <F index={3}><Coord line={{ m: 2, p: 0 }} points={[{ x: 0, y: 0, label: 'O' }]} xRange={[0, 5]} yRange={[0, 10]} /></F>,
    4: <F index={4}><Coord line={{ m: 2, p: 0 }} points={[{ x: 7, y: 14, label: '(7 ; 14)' }, { x: 7, y: 15, label: '(7 ; 15)', color: P.red }]} xRange={[0, 8]} yRange={[0, 18]} /></F>,
};
