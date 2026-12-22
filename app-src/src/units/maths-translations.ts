import { Lesson } from '../lesson';
import { m1fr } from './m1.fr';
import { m1en } from './m1.en';
import { m2fr } from './m2.fr';
import { m2en } from './m2.en';
import { m3fr } from './m3.fr';
import { m3en } from './m3.en';
import { m4fr } from './m4.fr';
import { m4en } from './m4.en';
import { m5fr } from './m5.fr';
import { m5en } from './m5.en';
import { m6fr } from './m6.fr';
import { m6en } from './m6.en';
import { m7fr } from './m7.fr';
import { m7en } from './m7.en';
import { m8fr } from './m8.fr';
import { m8en } from './m8.en';
import { m9fr } from './m9.fr';
import { m9en } from './m9.en';
import { m10fr } from './m10.fr';
import { m10en } from './m10.en';
import { m11fr } from './m11.fr';
import { m11en } from './m11.en';
import { m12fr } from './m12.fr';
import { m12en } from './m12.en';

/* French and English versions of the twelve maths units live beside their Arabic originals:
   src/units/m1.tsx (Arabic), src/units/m1.fr.tsx, src/units/m1.en.tsx.
   This map is the only place the app looks for them, so a unit appears in French and English
   as soon as its pair is added here. */

export const mathsTranslations: Record<string, { fr?: Lesson; en?: Lesson }> = {
    '1': { fr: m1fr, en: m1en },
    '2': { fr: m2fr, en: m2en },
    '3': { fr: m3fr, en: m3en },
    '4': { fr: m4fr, en: m4en },
    '5': { fr: m5fr, en: m5en },
    '6': { fr: m6fr, en: m6en },
    '7': { fr: m7fr, en: m7en },
    '8': { fr: m8fr, en: m8en },
    '9': { fr: m9fr, en: m9en },
    '10': { fr: m10fr, en: m10en },
    '11': { fr: m11fr, en: m11en },
    '12': { fr: m12fr, en: m12en },
};
