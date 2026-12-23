import React from 'react';
import { useI18n } from '../i18n';
import { Card, P } from './figures-kit';

const cap = {
    ar: [
        'التلوث إدخال مواد أو طاقة إلى الوسط بما يُخلّ بتوازنه.',
        'أهم ملوّثات الهواء من احتراق الوقود: CO2 و CO و SO2 وأكاسيد الآزوت.',
        'SO2 و NOx مع بخار الماء يعطيان حمضين، فينزل المطر حمضياً.',
        'غازات الدفيئة تزيد الاحتباس الحراري، و CFC تتلف طبقة الأوزون.',
        'التقليل يبدأ من المصدر: ترشيد الطاقة والنقل العام والطاقات المتجددة.',
    ],
    fr: [
        'La pollution introduit des matières ou de l’énergie qui rompent l’équilibre.',
        'Les polluants majeurs viennent de la combustion : CO2, CO, SO2, NOx.',
        'SO2 et NOx avec la vapeur d’eau donnent des acides : pluies acides.',
        'Les gaz à effet de serre renforcent l’effet de serre ; les CFC attaquent l’ozone.',
        'Réduire à la source : sobriété, transports publics, énergies renouvelables.',
    ],
    en: [
        'Pollution adds matter or energy that upsets the balance.',
        'Main air pollutants come from burning fuel: CO2, CO, SO2, NOx.',
        'SO2 and NOx with water vapour form acids: acid rain.',
        'Greenhouse gases strengthen the greenhouse effect; CFCs damage the ozone layer.',
        'Cut it at the source: efficiency, public transport, renewables.',
    ],
};

function F({ index, children }: { index: number; children: React.ReactNode }) {
    const { lang } = useI18n();
    const lines = cap[lang] ?? cap.ar;
    return <Card caption={lines[index]}>{children}</Card>;
}

function Molecules({ names }: { names: string[] }) {
    return (
        <svg viewBox="0 0 320 150" role="img" aria-label="pollutants">
            {names.map((n, i) => (
                <g key={n}>
                    <circle cx={70 + i * 70} cy="70" r="24" fill="none" stroke={i % 2 ? P.teal : P.gold} strokeWidth="1.7" />
                    <text x={70 + i * 70} y="75" textAnchor="middle" fontSize="11" fill={P.cream}>{n}</text>
                </g>
            ))}
        </svg>
    );
}

function AcidRain() {
    return (
        <svg viewBox="0 0 320 170" role="img" aria-label="acid rain">
            <ellipse cx="120" cy="44" rx="52" ry="24" fill="none" stroke={P.dim} strokeWidth="1.6" />
            <ellipse cx="168" cy="40" rx="38" ry="20" fill="none" stroke={P.dim} strokeWidth="1.6" />
            {[90, 115, 140, 165, 190].map((x, i) => (
                <line key={i} x1={x} y1={62 + (i % 2) * 6} x2={x - 6} y2={92 + (i % 2) * 6} stroke={P.teal} strokeWidth="1.6" />
            ))}
            <path d="M40 140 h240" stroke={P.gold} strokeWidth="1.6" />
            <path d="M120 140 l10 -22 10 22" fill="none" stroke={P.gold2} strokeWidth="1.6" />
            <text x="196" y="136" fontSize="11" fill={P.gold2}>pH bas</text>
        </svg>
    );
}

function Cycle() {
    return (
        <svg viewBox="0 0 320 160" role="img" aria-label="recycle">
            {[0, 1, 2].map((i) => {
                const a = (i * 2 * Math.PI) / 3 - Math.PI / 2;
                const x = 160 + 62 * Math.cos(a);
                const y = 82 + 52 * Math.sin(a);
                return (
                    <g key={i}>
                        <path d={'M' + x + ' ' + y + ' l14 4 -10 10'} fill="none" stroke={P.gold} strokeWidth="2" />
                        <circle cx={x} cy={y} r="5" fill={P.gold2} />
                    </g>
                );
            })}
            <circle cx="160" cy="82" r="34" fill="none" stroke={P.teal} strokeWidth="1.6" strokeDasharray="6 5" />
            <text x="160" y="87" textAnchor="middle" fontSize="11" fill={P.teal}>3R</text>
        </svg>
    );
}

export const c6Figures: Record<number, React.ReactNode> = {
    0: <F index={0}><Molecules names={['CO2', 'CO', 'SO2']} /></F>,
    1: <F index={1}><Molecules names={['SO2', 'NOx', 'CO']} /></F>,
    2: <F index={2}><AcidRain /></F>,
    3: <F index={3}><Cycle /></F>,
    4: <F index={4}><Cycle /></F>,
};
