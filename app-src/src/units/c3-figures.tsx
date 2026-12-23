import React from 'react';
import { useI18n } from '../i18n';
import { Card, P } from './figures-kit';

const cap = {
    ar: [
        'تترابط الذرات لتكمل طبقتها الخارجية، والرابطة هي القوة التي تجذب بينها.',
        'في الرابطة الأيونية تنتقل إلكترونات من فلز إلى لافلز فتنشأ شاردة موجبة وسالبة.',
        'في الرابطة التساهمية تتشارك ذرتان لافلزيتان إلكترونات، كما في H2O و CO2.',
        'تُكتب الصيغة بحيث يكون مجموع الشحنات معدوماً، ومنه MgCl2.',
        'المركبات الأيونية توصل التيار في المحلول لأن شواردها حرة الحركة.',
    ],
    fr: [
        'Les atomes s’associent pour compléter leur couche externe : c’est la liaison.',
        'Liaison ionique : transfert d’électrons du métal vers le non-métal, ions + et −.',
        'Liaison covalente : deux atomes partagent des électrons, comme H2O et CO2.',
        'La formule s’écrit pour que la somme des charges soit nulle : MgCl2.',
        'Les composés ioniques conduisent en solution, leurs ions sont libres.',
    ],
    en: [
        'Atoms bond to complete their outer shell; the bond is the force between them.',
        'Ionic bond: electrons move from metal to non-metal, giving + and − ions.',
        'Covalent bond: two atoms share electrons, as in H2O and CO2.',
        'The formula keeps the charge sum zero: MgCl2.',
        'Ionic compounds conduct in solution because their ions move freely.',
    ],
};

function F({ index, children }: { index: number; children: React.ReactNode }) {
    const { lang } = useI18n();
    const lines = cap[lang] ?? cap.ar;
    return <Card caption={lines[index]}>{children}</Card>;
}

function Pair({ transfer = false, share = false, labels = ['', ''] }: { transfer?: boolean; share?: boolean; labels?: [string, string] }) {
    return (
        <svg viewBox="0 0 320 160" role="img" aria-label="bond">
            <circle cx="110" cy="80" r="34" fill="none" stroke={P.gold} strokeWidth="1.8" />
            <circle cx="210" cy="80" r="34" fill="none" stroke={P.teal} strokeWidth="1.8" />
            <text x="110" y="86" textAnchor="middle" fontSize="14" fill={P.gold2}>{labels[0]}</text>
            <text x="210" y="86" textAnchor="middle" fontSize="14" fill={P.teal}>{labels[1]}</text>
            {transfer && (
                <>
                    <circle cx="152" cy="62" r="4" fill={P.cream} />
                    <line x1="158" y1="62" x2="176" y2="62" stroke={P.gold2} strokeWidth="1.6" />
                    <polygon points="176,62 168,58 168,66" fill={P.gold2} />
                    <text x="110" y="132" textAnchor="middle" fontSize="12" fill={P.gold2}>+</text>
                    <text x="210" y="132" textAnchor="middle" fontSize="12" fill={P.teal}>−</text>
                </>
            )}
            {share && (
                <>
                    <circle cx="152" cy="80" r="4" fill={P.cream} />
                    <circle cx="168" cy="80" r="4" fill={P.cream} />
                </>
            )}
        </svg>
    );
}

function Ions() {
    return (
        <svg viewBox="0 0 320 160" role="img" aria-label="ions in solution">
            <rect x="70" y="26" width="180" height="106" rx="8" fill="none" stroke={P.dim} strokeWidth="1.5" />
            <rect x="72" y="60" width="176" height="70" fill={P.teal} opacity="0.2" />
            {[[100, 90], [140, 110], [180, 84], [220, 106]].map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="9" fill={i % 2 ? P.teal : P.gold2} opacity="0.9" />
            ))}
        </svg>
    );
}

export const c3Figures: Record<number, React.ReactNode> = {
    0: <F index={0}><Pair labels={['A', 'B']} /></F>,
    1: <F index={1}><Pair transfer labels={['Na', 'Cl']} /></F>,
    2: <F index={2}><Pair share labels={['H', 'O']} /></F>,
    3: <F index={3}><Pair share labels={['Mg', 'Cl']} /></F>,
    4: <F index={4}><Ions /></F>,
};
