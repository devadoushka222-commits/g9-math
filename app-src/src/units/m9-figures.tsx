import React from 'react';
import { useI18n } from '../i18n';
import { Card, Coord, P } from './figures-kit';

const cap = {
    ar: [
        'جملة معادلتين: معادلتان من الدرجة الأولى بمجهولين نبحث عن قيمتهما معاً.',
        'الحل زوج مرتب يحقق المعادلتين في الوقت نفسه، وهو نقطة تقاطع المستقيمين.',
        'بطريقة التعويض نستخرج مجهولاً بدلالة الآخر ثم نعوّضه في المعادلة الثانية.',
        'بطريقة الجمع نضرب حتى يتعاكس المعاملان ثم نجمع فيُحذف أحد المجهولين.',
        'حالات البيان: نقطة واحدة فحل وحيد، ومستقيمان متوازيان فلا حل.',
    ],
    fr: [
        'Un système : deux équations du premier degré à deux inconnues, à résoudre ensemble.',
        'La solution est un couple qui vérifie les deux équations : le point d’intersection des droites.',
        'Par substitution, on exprime une inconnue avec l’autre puis on remplace.',
        'Par combinaison, on multiplie pour opposer les coefficients puis on additionne.',
        'Sur le graphique : un point, une solution unique ; deux droites parallèles, aucune solution.',
    ],
    en: [
        'A system: two first-degree equations in two unknowns, solved together.',
        'The solution is a pair satisfying both equations: the intersection point of the lines.',
        'By substitution, express one unknown through the other, then replace.',
        'By elimination, multiply to oppose the coefficients, then add.',
        'On the graph: one point means one solution; parallel lines mean none.',
    ],
};

function F({ index, children }: { index: number; children: React.ReactNode }) {
    const { lang } = useI18n();
    const lines = cap[lang] ?? cap.ar;
    return <Card caption={lines[index]}>{children}</Card>;
}

export const m9Figures: Record<number, React.ReactNode> = {
    0: <F index={0}><Coord line={{ m: -2, p: 7 }} xRange={[0, 5]} yRange={[0, 8]} /></F>,
    1: <F index={1}><Coord lines={[{ m: -2, p: 7 }, { m: 1, p: -2 }]} points={[{ x: 3, y: 1, label: '(3 ; 1)', color: P.gold2 }]} xRange={[0, 5]} yRange={[0, 8]} /></F>,
    2: <F index={2}><Coord lines={[{ m: -2, p: 7 }, { m: 1, p: -2, color: P.teal }]} xRange={[0, 5]} yRange={[0, 8]} /></F>,
    3: <F index={3}><Coord lines={[{ m: -2, p: 7 }, { m: 1, p: -2, color: P.teal }]} xRange={[0, 5]} yRange={[0, 8]} /></F>,
    4: <F index={4}><Coord lines={[{ m: 1, p: 0 }, { m: 1, p: 3, color: P.teal }]} xRange={[-2, 4]} yRange={[-2, 6]} /></F>,
};
