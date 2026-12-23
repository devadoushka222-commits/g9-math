import React from 'react';
import { useI18n } from '../i18n';
import { Card, P } from './figures-kit';

const cap = {
    ar: [
        'القدرة الكهربائية ما يستهلكه الجهاز في كل ثانية، وحدتها الواط.',
        'P = U × I، فجهاز على 220 V يمر فيه 5 A قدرته 1100 W.',
        'الطاقة ما يستهلكه الجهاز خلال مدة: E = P × t.',
        'الكيلوواط ساعة = 3.6 × 10⁶ جول، وهي وحدة العداد والفاتورة.',
        'الكلفة = الطاقة بالكيلوواط ساعة × سعر الكيلوواط ساعة.',
    ],
    fr: [
        'La puissance est l’énergie consommée chaque seconde, en watts.',
        'P = U × I : 220 V et 5 A donnent 1100 W.',
        'L’énergie consommée sur une durée : E = P × t.',
        'Le kilowattheure vaut 3,6 × 10⁶ J : c’est l’unité du compteur.',
        'Le coût = énergie en kWh × prix du kWh.',
    ],
    en: [
        'Power is the energy used each second, in watts.',
        'P = U × I: 220 V at 5 A gives 1100 W.',
        'Energy over a time: E = P × t.',
        'A kilowatt-hour is 3.6 × 10⁶ J, the unit of the meter.',
        'Cost = energy in kWh × price per kWh.',
    ],
};

function F({ index, children }: { index: number; children: React.ReactNode }) {
    const { lang } = useI18n();
    const lines = cap[lang] ?? cap.ar;
    return <Card caption={lines[index]}>{children}</Card>;
}

function Lamp({ watts }: { watts: string }) {
    return (
        <svg viewBox="0 0 320 150" role="img" aria-label="lamp">
            <circle cx="120" cy="70" r="30" fill="none" stroke={P.gold} strokeWidth="1.8" />
            <line x1="105" y1="95" x2="135" y2="95" stroke={P.gold} strokeWidth="1.8" />
            <line x1="110" y1="103" x2="130" y2="103" stroke={P.gold} strokeWidth="1.8" />
            <text x="196" y="76" fontSize="15" fill={P.gold2}>{watts}</text>
        </svg>
    );
}

function Meter() {
    return (
        <svg viewBox="0 0 320 150" role="img" aria-label="meter">
            <rect x="90" y="26" width="140" height="90" rx="10" fill="none" stroke={P.gold} strokeWidth="1.8" />
            <rect x="110" y="46" width="100" height="30" rx="4" fill="none" stroke={P.cream} strokeWidth="1.4" />
            <text x="160" y="68" textAnchor="middle" fontSize="16" fill={P.gold2}>0042</text>
            <text x="160" y="100" textAnchor="middle" fontSize="11" fill={P.dim}>kWh</text>
        </svg>
    );
}

function Bill() {
    return (
        <svg viewBox="0 0 320 150" role="img" aria-label="bill">
            <rect x="80" y="20" width="160" height="104" rx="8" fill="none" stroke={P.gold} strokeWidth="1.6" />
            <text x="100" y="48" fontSize="12" fill={P.cream}>120 kWh</text>
            <text x="100" y="72" fontSize="12" fill={P.cream}>× 0,15 / kWh</text>
            <line x1="96" y1="84" x2="224" y2="84" stroke={P.dim} strokeWidth="1" />
            <text x="100" y="108" fontSize="13" fill={P.gold2}>= 18</text>
        </svg>
    );
}

export const p5Figures: Record<number, React.ReactNode> = {
    0: <F index={0}><Lamp watts="1100 W" /></F>,
    1: <F index={1}><Lamp watts="220 V × 5 A" /></F>,
    2: <F index={2}><Lamp watts="E = P × t" /></F>,
    3: <F index={3}><Meter /></F>,
    4: <F index={4}><Bill /></F>,
};
