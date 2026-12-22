export type Unit = {
    number: string;
    arabic: string;
    original: string;
    hours: number;
    included: boolean;
    note?: string;
    noteFr?: string;
    noteEn?: string;
    ready: boolean;
    path?: string;
};

export type Subject = {
    id: 'math' | 'physics' | 'chemistry';
    name: string;
    count: string;
    units: Unit[];
    path: string;
};

export const subjects: Subject[] = [
    {
        id: 'math',
        name: 'رياضيات',
        count: '12 وحدة',
        path: '/math',
        units: [
            { number: '1', arabic: 'الأعداد الحقيقية', original: 'Les nombres réels', hours: 15, included: true, ready: true, path: '/math/1' },
            { number: '2', arabic: 'التعابير الجبرية', original: 'Expressions algébriques', hours: 16, included: true, ready: true, path: '/math/2' },
            { number: '3', arabic: 'المستقيمات والدوائر', original: 'Droites et cercles', hours: 20, included: true, ready: true, path: '/math/3' },
            { number: '4', arabic: 'التناسب والمعلم', original: 'Proportionnalité et repère', hours: 8, included: true, ready: true, path: '/math/4' },
            { number: '5', arabic: 'المستقيمات في معلم', original: 'Droites dans un repère', hours: 10, included: true, ready: true, path: '/math/5' },
            { number: '6', arabic: 'خاصية طاليس', original: 'Propriété de Thalès', hours: 6, included: true, ready: true, path: '/math/6' },
            { number: '7', arabic: 'الهندسة التحليلية', original: 'Géométrie analytique', hours: 10, included: true, ready: true, path: '/math/7' },
            {
                number: '8',
                arabic: 'النسب المثلثية',
                original: 'Relations trigonométriques',
                hours: 10,
                included: true,
                note: 'في آخر لائحة: الجزء الأول فقط، الزوايا الحادة.',
                noteFr: 'Dans la dernière liste : la première partie seulement, les angles aigus.',
                noteEn: 'On the last list: the first part only, acute angles.',
                ready: true,
                path: '/math/8',
            },
            { number: '9', arabic: 'جملة معادلتين', original: "Système d'équations", hours: 10, included: false, ready: true, path: '/math/9' },
            { number: '10', arabic: 'الانسحاب والأشعة', original: 'Translations et vecteurs', hours: 10, included: false, ready: true, path: '/math/10' },
            { number: '11', arabic: 'السلاسل الإحصائية', original: 'Relevés statistiques', hours: 10, included: false, ready: true, path: '/math/11' },
            { number: '12', arabic: 'المثلثات المتشابهة', original: 'Triangles semblables', hours: 15, included: false, ready: true, path: '/math/12' },
        ],
    },
    {
        id: 'physics',
        name: 'فيزياء',
        count: '10 فصول',
        path: '/physics',
        units: [
            { number: '1', arabic: 'التوتر المستمر', original: 'Tension continue', hours: 6, included: true, ready: true, path: '/physics/1', note: 'الأقسام داخل الفصل غير مثبتة بعد على الوثيقة الرسمية، وتحتاج مراجعة مدرّس.',
                noteFr: 'Les sections de ce chapitre ne sont pas encore établies sur le document officiel, et demandent une relecture par un professeur.',
                noteEn: 'The sections of this chapter are not yet set out in the official document, and need a teacher’s review.' },
            { number: '2', arabic: 'التوترات المتناوبة', original: 'Tensions alternatives', hours: 5, included: true, ready: true, path: '/physics/2', note: 'الأقسام داخل الفصل غير مثبتة بعد على الوثيقة الرسمية، وتحتاج مراجعة مدرّس.',
                noteFr: 'Les sections de ce chapitre ne sont pas encore établies sur le document officiel, et demandent une relecture par un professeur.',
                noteEn: 'The sections of this chapter are not yet set out in the official document, and need a teacher’s review.' },
            { number: '3', arabic: 'توتر الشبكة', original: 'La tension du secteur', hours: 3, included: true, ready: true, path: '/physics/3', note: 'الأقسام داخل الفصل غير مثبتة بعد على الوثيقة الرسمية، وتحتاج مراجعة مدرّس.',
                noteFr: 'Les sections de ce chapitre ne sont pas encore établies sur le document officiel, et demandent une relecture par un professeur.',
                noteEn: 'The sections of this chapter are not yet set out in the official document, and need a teacher’s review.' },
            { number: '4', arabic: 'النواقل الأومية', original: 'Conducteurs ohmiques', hours: 8, included: true, ready: true, path: '/physics/4', note: 'الأقسام داخل الفصل غير مثبتة بعد على الوثيقة الرسمية، وتحتاج مراجعة مدرّس.',
                noteFr: 'Les sections de ce chapitre ne sont pas encore établies sur le document officiel, et demandent une relecture par un professeur.',
                noteEn: 'The sections of this chapter are not yet set out in the official document, and need a teacher’s review.' },
            { number: '5', arabic: 'القدرة والطاقة الكهربائية', original: 'Puissance et énergie électrique', hours: 6, included: true, ready: true, path: '/physics/5', note: 'الأقسام داخل الفصل غير مثبتة بعد على الوثيقة الرسمية، وتحتاج مراجعة مدرّس.',
                noteFr: 'Les sections de ce chapitre ne sont pas encore établies sur le document officiel, et demandent une relecture par un professeur.',
                noteEn: 'The sections of this chapter are not yet set out in the official document, and need a teacher’s review.' },
            {
                number: '6',
                arabic: 'العدسات',
                original: 'Les lentilles',
                hours: 5,
                included: false,
                ready: true,
                path: '/physics/6',
                note: 'بدون الجزء 3 (تباعد العدسة الرقيقة). والأقسام داخل الفصل غير مثبتة بعد على الوثيقة الرسمية، وتحتاج مراجعة مدرّس.',
                noteFr: 'Sans la partie 3 (divergence de la lentille mince). Les sections de ce chapitre ne sont pas encore établies sur le document officiel, et demandent une relecture par un professeur.',
                noteEn: 'Without part 3 (divergence of a thin lens). The sections of this chapter are not yet set out in the official document, and need a teacher’s review.',
            },
            { number: '7', arabic: 'الأفعال الميكانيكية', original: 'Les actions mécaniques', hours: 6, included: true, ready: true, path: '/physics/7', note: 'الأقسام داخل الفصل غير مثبتة بعد على الوثيقة الرسمية، وتحتاج مراجعة مدرّس.',
                noteFr: 'Les sections de ce chapitre ne sont pas encore établies sur le document officiel, et demandent une relecture par un professeur.',
                noteEn: 'The sections of this chapter are not yet set out in the official document, and need a teacher’s review.' },
            { number: '8', arabic: 'توازن جسم', original: "Équilibre d'un corps", hours: 5, included: true, ready: true, path: '/physics/8', note: 'الأقسام داخل الفصل غير مثبتة بعد على الوثيقة الرسمية، وتحتاج مراجعة مدرّس.',
                noteFr: 'Les sections de ce chapitre ne sont pas encore établies sur le document officiel, et demandent une relecture par un professeur.',
                noteEn: 'The sections of this chapter are not yet set out in the official document, and need a teacher’s review.' },
            { number: '9', arabic: 'دفع أرخميدس', original: "Poussée d'Archimède", hours: 5, included: false, ready: true, path: '/physics/9', note: 'الأقسام داخل الفصل غير مثبتة بعد على الوثيقة الرسمية، وتحتاج مراجعة مدرّس.',
                noteFr: 'Les sections de ce chapitre ne sont pas encore établies sur le document officiel, et demandent une relecture par un professeur.',
                noteEn: 'The sections of this chapter are not yet set out in the official document, and need a teacher’s review.' },
            { number: '10', arabic: 'الضغط في السوائل', original: 'Pression dans les liquides', hours: 7, included: false, ready: true, path: '/physics/10', note: 'الأقسام داخل الفصل غير مثبتة بعد على الوثيقة الرسمية، وتحتاج مراجعة مدرّس.',
                noteFr: 'Les sections de ce chapitre ne sont pas encore établies sur le document officiel, et demandent une relecture par un professeur.',
                noteEn: 'The sections of this chapter are not yet set out in the official document, and need a teacher’s review.' },
        ],
    },
    {
        id: 'chemistry',
        name: 'كيمياء',
        count: '6 وحدات',
        path: '/chemistry',
        units: [
            { number: '1', arabic: 'بنية الذرة', original: "Structure de l'atome", hours: 6, included: true, ready: true, path: '/chemistry/1', note: 'بدون المقاطع الموقوفة في الوثيقة، ومنها المول.',
                noteFr: 'Sans les sections suspendues du document, dont la mole.',
                noteEn: 'Without the suspended sections of the document, including the mole.' },
            {
                number: '2',
                arabic: 'توزيع الإلكترونات في الذرات والجدول الدوري',
                original: 'Répartition des électrons dans les atomes et tableau périodique',
                hours: 6,
                included: true,
                ready: true,
                path: '/chemistry/2',
                note: 'بدون جدول مندلييف (مقطع موقوف).',
                noteFr: 'Sans le tableau de Mendeleïev (section suspendue).',
                noteEn: 'Without Mendeleev’s table (a suspended section).',
            },
            { number: '3', arabic: 'الرابطة الكيميائية', original: 'Liaison chimique', hours: 10, included: true, ready: true, path: '/chemistry/3', note: 'بدون الشبكة البلورية والنشاط 2 (مقاطع موقوفة).',
                noteFr: 'Sans le réseau cristallin ni l’activité 2 (sections suspendues).',
                noteEn: 'Without the crystal lattice and activity 2 (suspended sections).' },
            { number: '4', arabic: 'الكيمياء الكهربائية', original: 'Électrochimie', hours: 14, included: true, ready: true, path: '/chemistry/4', note: 'بدون عدد الأكسدة وبنية البطارية الجافة (مقاطع موقوفة).',
                noteFr: 'Sans le nombre d’oxydation ni la structure de la pile sèche (sections suspendues).',
                noteEn: 'Without the oxidation number and the dry-cell structure (suspended sections).' },
            {
                number: '5',
                arabic: 'الكيمياء العضوية: الهيدروكربونات الأليفاتية',
                original: 'Chimie organique: Hydrocarbures aliphatiques',
                hours: 16,
                included: false,
                ready: true,
                path: '/chemistry/5',
                note: 'بدون الألكيلات المحددة، وتسمية الألكينات والألكاينات عند n=4 و5، والزمرة الوظيفية، وتفاعلات الاستبدال والإضافة (مقاطع موقوفة).',
                noteFr: 'Sans les alkyles indiqués, la nomenclature des alcènes et des alcynes pour n=4 et 5, le groupe fonctionnel, et les réactions de substitution et d’addition (sections suspendues).',
                noteEn: 'Without the specified alkyls, the naming of alkenes and alkynes at n=4 and 5, the functional group, and substitution and addition reactions (suspended sections).',
            },
            {
                number: '6',
                arabic: 'الكيمياء والبيئة: آثار التلوث',
                original: 'Chimie et environnement: Effets de la pollution',
                hours: 4,
                included: false,
                ready: true,
                path: '/chemistry/6',
                note: 'بدون تلوث المعادن الثقيلة، ودورة الكربون والآزوت، ومقطع الحلول (مقاطع موقوفة).',
                noteFr: 'Sans la pollution par les métaux lourds, le cycle du carbone et de l’azote, et la section des solutions (sections suspendues).',
                noteEn: 'Without heavy-metal pollution, the carbon and nitrogen cycles, and the solutions section (suspended sections).',
            },
        ],
    },
];

export function unitNote(unit: Unit, lang: 'ar' | 'fr' | 'en'): string | undefined {
    if (lang === 'fr') return unit.noteFr ?? unit.note;
    if (lang === 'en') return unit.noteEn ?? unit.note;
    return unit.note;
}

export const readyCount = subjects.reduce(
    (total, subject) => total + subject.units.filter((unit) => unit.ready).length,
    0,
);
export const unitCount = subjects.reduce((total, subject) => total + subject.units.length, 0);
