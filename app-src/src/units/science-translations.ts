import { Lesson } from '../lesson';
import { p1fr } from './p1.fr';
import { p1en } from './p1.en';
import { p2fr } from './p2.fr';
import { p2en } from './p2.en';
import { p3fr } from './p3.fr';
import { p3en } from './p3.en';
import { p4fr } from './p4.fr';
import { p4en } from './p4.en';
import { p5fr } from './p5.fr';
import { p5en } from './p5.en';
import { p6fr } from './p6.fr';
import { p6en } from './p6.en';
import { p7fr } from './p7.fr';
import { p7en } from './p7.en';
import { p8fr } from './p8.fr';
import { p8en } from './p8.en';
import { p9fr } from './p9.fr';
import { p9en } from './p9.en';
import { p10fr } from './p10.fr';
import { p10en } from './p10.en';
import { c1fr } from './c1.fr';
import { c1en } from './c1.en';
import { c2fr } from './c2.fr';
import { c2en } from './c2.en';
import { c3fr } from './c3.fr';
import { c3en } from './c3.en';
import { c4fr } from './c4.fr';
import { c4en } from './c4.en';
import { c5fr } from './c5.fr';
import { c5en } from './c5.en';
import { c6fr } from './c6.fr';
import { c6en } from './c6.en';

/* French and English versions of the physics and chemistry units live beside their Arabic
   originals: src/units/p1.tsx (Arabic), src/units/p1.fr.tsx, src/units/p1.en.tsx.
   This map is the only place the app looks for them, so a unit appears in French and English
   as soon as its pair is added here. */

export const physicsTranslations: Record<string, { fr?: Lesson; en?: Lesson }> = {
    '1': { fr: p1fr, en: p1en },
    '2': { fr: p2fr, en: p2en },
    '3': { fr: p3fr, en: p3en },
    '4': { fr: p4fr, en: p4en },
    '5': { fr: p5fr, en: p5en },
    '6': { fr: p6fr, en: p6en },
    '7': { fr: p7fr, en: p7en },
    '8': { fr: p8fr, en: p8en },
    '9': { fr: p9fr, en: p9en },
    '10': { fr: p10fr, en: p10en },
};

export const chemistryTranslations: Record<string, { fr?: Lesson; en?: Lesson }> = {
    '1': { fr: c1fr, en: c1en },
    '2': { fr: c2fr, en: c2en },
    '3': { fr: c3fr, en: c3en },
    '4': { fr: c4fr, en: c4en },
    '5': { fr: c5fr, en: c5en },
    '6': { fr: c6fr, en: c6en },
};
