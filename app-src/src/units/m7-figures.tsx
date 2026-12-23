import React from 'react';
import { useI18n } from '../i18n';
import { Card, Coord, Triangle, P } from './figures-kit';

const cap = {
    ar: [
        'الهندسة التحليلية تحوّل الشكل الهندسي إلى إحداثيات، فتصير المسألة حساباً.',
        'من نقطتين: الطول بالجذر المربعي، والمنتصف بمعدّل الإحداثيين، والميل بالفرق في الترتيب على الفرق في الفاصلة.',
        'معادلة المستقيم من نقطة وميل: y = m(x − xA) + yA ثم تُنشر إلى y = mx + p.',
        'لفحص انتماء نقطة نعوّض فاصلتها ونقارن الناتج بترتيبها.',
        'من الأطوال نستنتج طبيعة المثلث: عكس فيثاغورس يكشف الزاوية القائمة.',
    ],
    fr: [
        'La géométrie analytique traduit une figure en coordonnées : le problème devient un calcul.',
        'De deux points : longueur par la racine carrée, milieu par la moyenne, coefficient par Δy/Δx.',
        'Équation d’une droite par un point et le coefficient : y = m(x − xA) + yA, puis y = mx + p.',
        'Pour tester un point, on remplace x et on compare au y du point.',
        'Des longueurs on déduit la nature du triangle : la réciproque de Pythagore donne l’angle droit.',
    ],
    en: [
        'Analytic geometry turns a figure into coordinates, so the problem becomes arithmetic.',
        'From two points: length by the square root, midpoint by the average, gradient by Δy/Δx.',
        'A line from a point and the gradient: y = m(x − xA) + yA, then y = mx + p.',
        'To test a point, substitute its x and compare with its y.',
        'From the lengths you get the triangle’s nature: the converse of Pythagoras finds the right angle.',
    ],
};

function F({ index, children }: { index: number; children: React.ReactNode }) {
    const { lang } = useI18n();
    const lines = cap[lang] ?? cap.ar;
    return <Card caption={lines[index]}>{children}</Card>;
}

export const m7Figures: Record<number, React.ReactNode> = {
    0: <F index={0}><Coord points={[{ x: 1, y: 1, label: 'A' }, { x: 5, y: 4, label: 'B' }]} xRange={[0, 6]} yRange={[0, 6]} /></F>,
    1: <F index={1}><Coord points={[{ x: 1, y: 1, label: 'A' }, { x: 5, y: 3, label: 'B' }, { x: 3, y: 2, label: 'M', color: P.teal }]} xRange={[0, 6]} yRange={[0, 5]} /></F>,
    2: <F index={2}><Coord line={{ m: 2, p: -1 }} points={[{ x: 1, y: 1, label: 'A' }]} xRange={[0, 5]} yRange={[-1, 9]} /></F>,
    3: <F index={3}><Coord line={{ m: 2, p: -1 }} points={[{ x: 2, y: 3, label: '(2 ; 3)' }, { x: 4, y: 9, label: '(4 ; 9)', color: P.red }]} xRange={[0, 5]} yRange={[0, 9]} /></F>,
    4: <F index={4}><Triangle right labels={['3', '4', '5']} /></F>,
};
