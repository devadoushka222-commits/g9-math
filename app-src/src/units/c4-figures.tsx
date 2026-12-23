import React from 'react';
import { useI18n } from '../i18n';
import { Card, P } from './figures-kit';

const cap = {
    ar: [
        'الأكسدة فقدان إلكترونات، والإرجاع كسبها، ويحدثان معاً.',
        'في الخلية الغلفانية: المصعد قطب الأكسدة، والمهبط قطب الإرجاع.',
        'في خلية الزنك والنحاس يتأكسد الزنك وتُرجَع شوارد النحاس.',
        'الإلكترونات تنتقل في الدارة الخارجية من الزنك إلى النحاس.',
        'الجسر الملحي ينقل الأيونات ويحفظ التعادل الكهربائي.',
    ],
    fr: [
        'Oxydation : perte d’électrons ; réduction : gain d’électrons.',
        'Pile : l’anode est le siège de l’oxydation, la cathode celui de la réduction.',
        'Pile zinc-cuivre : le zinc s’oxyde, les ions cuivre sont réduits.',
        'Les électrons circulent du zinc vers le cuivre dans le circuit extérieur.',
        'Le pont salin transporte les ions et garde l’électronneutralité.',
    ],
    en: [
        'Oxidation loses electrons; reduction gains them; both happen together.',
        'In a cell the anode is where oxidation happens, the cathode where reduction does.',
        'Zinc-copper cell: zinc is oxidised, copper ions are reduced.',
        'Electrons travel from zinc to copper in the outer circuit.',
        'The salt bridge carries ions and keeps the solution neutral.',
    ],
};

function F({ index, children }: { index: number; children: React.ReactNode }) {
    const { lang } = useI18n();
    const lines = cap[lang] ?? cap.ar;
    return <Card caption={lines[index]}>{children}</Card>;
}

function Cell({ bridge = false, flow = false }: { bridge?: boolean; flow?: boolean }) {
    return (
        <svg viewBox="0 0 320 180" role="img" aria-label="cell">
            <rect x="40" y="70" width="90" height="80" rx="6" fill="none" stroke={P.dim} strokeWidth="1.5" />
            <rect x="190" y="70" width="90" height="80" rx="6" fill="none" stroke={P.dim} strokeWidth="1.5" />
            <rect x="42" y="96" width="86" height="52" fill={P.teal} opacity="0.2" />
            <rect x="192" y="96" width="86" height="52" fill={P.teal} opacity="0.2" />
            <line x1="80" y1="40" x2="80" y2="120" stroke={P.cream} strokeWidth="2.4" />
            <line x1="240" y1="40" x2="240" y2="120" stroke={P.gold} strokeWidth="2.4" />
            <line x1="80" y1="40" x2="240" y2="40" stroke={P.cream} strokeWidth="1.6" />
            <text x="76" y="140" textAnchor="middle" fontSize="11" fill={P.cream}>Zn</text>
            <text x="244" y="140" textAnchor="middle" fontSize="11" fill={P.gold2}>Cu</text>
            {bridge && <path d="M100 96 q60 -34 120 0" fill="none" stroke={P.gold2} strokeWidth="3" />}
            {flow && (
                <>
                    <line x1="120" y1="34" x2="196" y2="34" stroke={P.gold2} strokeWidth="1.6" />
                    <polygon points="196,34 186,29 186,39" fill={P.gold2} />
                    <text x="158" y="26" textAnchor="middle" fontSize="10" fill={P.gold2}>e-</text>
                </>
            )}
        </svg>
    );
}

function Redox() {
    return (
        <svg viewBox="0 0 320 150" role="img" aria-label="redox">
            <circle cx="80" cy="75" r="24" fill="none" stroke={P.gold} strokeWidth="1.8" />
            <text x="80" y="80" textAnchor="middle" fontSize="12" fill={P.gold2}>M</text>
            <line x1="108" y1="62" x2="140" y2="52" stroke={P.cream} strokeWidth="1.6" />
            <polygon points="140,52 130,49 132,58" fill={P.cream} />
            <text x="146" y="50" fontSize="10" fill={P.cream}>e-</text>
            <circle cx="240" cy="75" r="24" fill="none" stroke={P.teal} strokeWidth="1.8" />
            <text x="240" y="80" textAnchor="middle" fontSize="12" fill={P.teal}>X</text>
            <line x1="212" y1="88" x2="180" y2="98" stroke={P.gold2} strokeWidth="1.6" />
            <polygon points="180,98 190,101 188,92" fill={P.gold2} />
            <text x="150" y="118" textAnchor="middle" fontSize="10" fill={P.gold2}>e-</text>
        </svg>
    );
}

export const c4Figures: Record<number, React.ReactNode> = {
    0: <F index={0}><Redox /></F>,
    1: <F index={1}><Cell /></F>,
    2: <F index={2}><Cell bridge /></F>,
    3: <F index={3}><Cell flow /></F>,
    4: <F index={4}><Cell bridge flow /></F>,
};
