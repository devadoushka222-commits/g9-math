import React from 'react';
import { useI18n } from '../i18n';
import { Card, NumberLine, NestedSets, Coord, P } from './figures-kit';

const cap = {
    ar: [
        'كل عدد حقيقي له نقطة واحدة على مستقيم الأعداد، وترتيب النقاط هو ترتيب القيم.',
        'المجموعات متداخلة: ℕ داخل ℤ داخل ℚ داخل ℝ.',
        'العدد غير الناطق مثل √2 ليس كسراً: قيمته 1,41… ولا ينتهي توسيعه ولا يتكرر.',
        'القيمة المطلقة هي البُعد عن الصفر: |−3| = |3| = 3.',
    ],
    fr: [
        'Chaque réel a un seul point sur la droite des nombres, et l’ordre des points suit celui des valeurs.',
        'Les ensembles sont emboîtés : ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ.',
        'Un irrationnel comme √2 n’est pas une fraction : 1,41… sans fin et sans période.',
        'La valeur absolue est la distance à zéro : |−3| = |3| = 3.',
    ],
    en: [
        'Every real number has one point on the number line, and the order of the points follows the values.',
        'The sets are nested: ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ.',
        'An irrational like √2 is not a fraction: 1.41… never ends and never repeats.',
        'Absolute value is the distance from zero: |−3| = |3| = 3.',
    ],
};

function F({ index, children }: { index: number; children: React.ReactNode }) {
    const { lang } = useI18n();
    const lines = cap[lang] ?? cap.ar;
    return <Card caption={lines[index]}>{children}</Card>;
}

export const m1Figures: Record<number, React.ReactNode> = {
    0: <F index={0}><NumberLine from={-4} to={4} points={[{ at: -3, label: '−3' }, { at: 0, label: '0' }, { at: 2.5, label: '2,5' }]} /></F>,
    1: <F index={1}><NestedSets labels={['ℝ', 'ℚ', 'ℤ', 'ℕ']} /></F>,
    2: <F index={2}><NumberLine from={1} to={2} marks={[1, 1.25, 1.5, 1.75, 2]} points={[{ at: 1.414, label: '√2', color: P.red }]} /></F>,
    3: <F index={3}><NumberLine from={-4} to={4} points={[{ at: -3, label: '|−3| = 3' }, { at: 3, label: '|3| = 3', color: P.gold2 }]} /></F>,
};
