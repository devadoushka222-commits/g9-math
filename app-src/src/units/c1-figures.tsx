import React from 'react';
import { useI18n } from '../i18n';

/* رسومات الوحدة 1 (بنية الذرة) بنفس ألوان الفيديو: خلفية خضراء داكنة، ذهبي للبروتونات،
   أزرق للنيوترونات، وأبيض للإلكترونات. كل شكل SVG خفيف (أقل من ٣ كيلوبايت). */

const C = {
    bg1: '#0b3527',
    bg2: '#062a1f',
    gold: '#d9a441',
    gold2: '#f0c978',
    teal: '#4a8fa8',
    cream: '#f3efe2',
    dim: '#9db3a6',
};

const card = { background: `linear-gradient(160deg, ${C.bg1} 0%, ${C.bg2} 100%)` };

const cap = {
    ar: [
        'الذرة: نواة في المركز فيها البروتونات والنيوترونات، وإلكترونات تدور حولها في طبقات.',
        'العدد الذري Z هو عدد البروتونات، والعدد الكتلي A هو مجموع البروتونات والنيوترونات.',
        'النظيران: العدد الذري نفسه والعدد الكتلي مختلف، أي نيوترونات أكثر أو أقل.',
    ],
    fr: [
        'L’atome : un noyau central avec les protons et les neutrons, et des électrons qui tournent autour en couches.',
        'Le numéro atomique Z est le nombre de protons ; le nombre de masse A est la somme des protons et des neutrons.',
        'Deux isotopes : même numéro atomique, nombres de masse différents, donc plus ou moins de neutrons.',
    ],
    en: [
        'The atom: a central nucleus with protons and neutrons, and electrons moving around it in shells.',
        'The atomic number Z is the number of protons; the mass number A is protons plus neutrons.',
        'Two isotopes: same atomic number, different mass numbers, so more or fewer neutrons.',
    ],
};

function Figure({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <figure style={{ margin: 0 }}>
            {children}
            <figcaption>{label}</figcaption>
        </figure>
    );
}

function Atom() {
    return (
        <svg viewBox="0 0 320 170" role="img" aria-label="atom" style={card}>
            <defs>
                <radialGradient id="c1n" cx="50%" cy="45%" r="60%">
                    <stop offset="0%" stopColor="#e9c06a" />
                    <stop offset="100%" stopColor="#a97b28" />
                </radialGradient>
            </defs>
            <ellipse cx="160" cy="85" rx="120" ry="52" fill="none" stroke={C.teal} strokeOpacity="0.45" strokeWidth="1.4" />
            <ellipse cx="160" cy="85" rx="70" ry="30" fill="none" stroke={C.gold} strokeOpacity="0.45" strokeWidth="1.4" />
            <circle cx="160" cy="85" r="24" fill="url(#c1n)" />
            <text x="160" y="90" textAnchor="middle" fontSize="15" fontWeight="700" fill="#2a1c05">+</text>
            {[[40, 85], [280, 85], [160, 33], [160, 137]].map(([x, y], i) => (
                <circle key={`o${i}`} cx={x} cy={y} r="5" fill={C.cream} />
            ))}
            {[[90, 65], [230, 105]].map(([x, y], i) => (
                <circle key={`i${i}`} cx={x} cy={y} r="5" fill={C.cream} />
            ))}
            <text x="160" y="24" textAnchor="middle" fontSize="11" fill={C.dim}>K · L</text>
            <text x="160" y="160" textAnchor="middle" fontSize="12" fill={C.gold2}>noyau · النواة</text>
        </svg>
    );
}

function Numbers() {
    const protons = [[138, 62], [150, 58], [162, 62], [138, 74], [150, 78], [162, 74]];
    const neutrons = [[144, 70], [156, 70], [168, 66], [168, 78], [144, 84], [156, 84]];
    return (
        <svg viewBox="0 0 320 170" role="img" aria-label="Z and A" style={card}>
            <circle cx="155" cy="72" r="42" fill="none" stroke={C.dim} strokeOpacity="0.5" strokeWidth="1.2" />
            {protons.map(([x, y], i) => (
                <circle key={`p${i}`} cx={x} cy={y} r="7" fill={C.gold} />
            ))}
            {neutrons.map(([x, y], i) => (
                <circle key={`n${i}`} cx={x} cy={y} r="7" fill={C.teal} />
            ))}
            <text x="155" y="30" textAnchor="middle" fontSize="12" fill={C.gold2}>Z = 6</text>
            <text x="155" y="140" textAnchor="middle" fontSize="12" fill={C.cream}>A = 6 + 6 = 12</text>
            <circle cx="248" cy="66" r="7" fill={C.gold} />
            <text x="262" y="70" fontSize="11" fill={C.gold2}>p⁺</text>
            <circle cx="248" cy="90" r="7" fill={C.teal} />
            <text x="262" y="94" fontSize="11" fill={C.teal}>n⁰</text>
            <line x1="20" y1="158" x2="300" y2="158" stroke={C.gold} strokeOpacity="0.35" strokeWidth="1" />
        </svg>
    );
}

function Isotopes() {
    const nucleus = (cx: number, neutrons: number, tag: string) => (
        <g key={tag}>
            {Array.from({ length: 4 }).map((_, i) => (
                <circle key={`p${tag}${i}`} cx={cx - 9 + (i % 2) * 12} cy={52 + Math.floor(i / 2) * 12} r="6" fill={C.gold} />
            ))}
            {Array.from({ length: neutrons }).map((_, i) => (
                <circle key={`n${tag}${i}`} cx={cx - 9 + (i % 2) * 12} cy={52 + Math.floor(i / 2) * 12 + (i % 2 ? 6 : -6) + 6} r="6" fill={C.teal} />
            ))}
            <text x={cx} y="112" textAnchor="middle" fontSize="12" fill={C.cream}>{tag}</text>
        </g>
    );
    return (
        <svg viewBox="0 0 320 170" role="img" aria-label="isotopes" style={card}>
            {nucleus(80, 4, 'A = 8')}
            {nucleus(240, 6, 'A = 10')}
            <text x="160" y="30" textAnchor="middle" fontSize="12" fill={C.gold2}>Z = 4</text>
            <line x1="30" y1="140" x2="290" y2="140" stroke={C.gold} strokeOpacity="0.35" strokeWidth="1" />
            <text x="160" y="160" textAnchor="middle" fontSize="11" fill={C.dim}>Z = 4 · Z = 4</text>
        </svg>
    );
}

function Fig({ index, children }: { index: number; children: React.ReactNode }) {
    const { lang } = useI18n();
    const lines = cap[lang] ?? cap.ar;
    return <Figure label={lines[index]}>{children}</Figure>;
}

/* عناصر جاهزة: كل شكل مكوّن مستقل يقرأ اللغة عند الرسم */
export const c1Figures: Record<number, React.ReactNode> = {
    0: <Fig index={0}><Atom /></Fig>,
    2: <Fig index={1}><Numbers /></Fig>,
    3: <Fig index={2}><Isotopes /></Fig>,
};
