/* YouTube explanation videos, matched to units by their Arabic title.
   Units that are not listed here have no verified video, so they get no
   button and no placeholder. */

export const UNIT_VIDEOS: Record<string, Record<number, string>> = {
    math: {
        1: 'https://www.youtube.com/watch?v=mC9Rmxydcok', // الأعداد الحقيقية
        2: 'https://www.youtube.com/watch?v=xMWTpNntnII', // التعابير الجبرية
        3: 'https://www.youtube.com/playlist?list=PLqDd_VjbNnloKQWVNZ1rLPsyW8ebv7D7Y', // المستقيمات والدوائر
        4: 'https://www.youtube.com/watch?v=tlv3EARFwZ4', // التناسب والمعلم
        5: 'https://www.youtube.com/watch?v=0S25yUCrk-U', // المستقيمات في معلم
        6: 'https://www.youtube.com/watch?v=u95S84mTHjk', // خاصية طاليس
        7: 'https://www.youtube.com/watch?v=htOxr-lfetw', // الهندسة التحليلية
        8: 'https://www.youtube.com/watch?v=uGioQ1vWLK0', // النسب المثلثية
        9: 'https://www.youtube.com/watch?v=SCE3N0Qngzc', // جملة معادلتين
        10: 'https://www.youtube.com/watch?v=qEeiv9IZ5_M', // الانسحاب والأشعة
        11: 'https://www.youtube.com/watch?v=EuRuhD2Y0ks', // السلاسل الإحصائية
        12: 'https://www.youtube.com/watch?v=I-x49t4z3sk', // المثلثات المتشابهة
    },
    physics: {
        1: 'https://www.youtube.com/watch?v=9iGCBZs6n64', // التوتر المستمر
        2: 'https://www.youtube.com/watch?v=ZPGpnaa2VAU', // التوترات المتناوبة
        4: 'https://www.youtube.com/watch?v=PMIUjIl1j54', // النواقل الأومية
        5: 'https://www.youtube.com/watch?v=nI8ATa_VJNo', // القدرة والطاقة الكهربائية
        6: 'https://www.youtube.com/watch?v=reVijm1HHJs', // العدسات
        7: 'https://www.youtube.com/watch?v=Yd_0LQcb9a4', // الأفعال الميكانيكية
        8: 'https://www.youtube.com/watch?v=YIlOzuijrBc', // توازن جسم
        10: 'https://www.youtube.com/watch?v=i7h9IhD7hQI', // الضغط في السوائل
    },
    chemistry: {
        1: 'https://www.youtube.com/watch?v=QnwP8M8xaj4', // بنية الذرة
        2: 'https://www.youtube.com/watch?v=pTqNBpvaQcg', // توزيع الإلكترونات في الذرات والجدول الدوري
        3: 'https://www.youtube.com/watch?v=CJfDFVF-AZk', // الرابطة الكيميائية
        4: 'https://www.youtube.com/watch?v=3RR6VpSMrss', // الكيمياء الكهربائية
        5: 'https://www.youtube.com/watch?v=l7EKytsBI_k', // الكيمياء العضوية: الهيدروكربونات الأليفاتية
    },
};

export function unitVideo(subjectId: string | undefined, number: number): string | undefined {
    if (!subjectId) return undefined;
    const byUnit = UNIT_VIDEOS[subjectId];
    if (!byUnit) return undefined;
    return byUnit[number];
}

/* In-app lesson videos, served from the same GitHub Pages site.
   To add one: drop the mp4 in g9-pwa/assets/video/ and add one line here.
   A unit with no entry shows no player at all. */
export const UNIT_FILES: Record<string, Record<number, string>> = {
    math: {
        1: 'assets/video/math-01.mp4',
        2: 'assets/video/math-02.mp4',
        3: 'assets/video/math-03.mp4',
        4: 'assets/video/math-04.mp4',
        5: 'assets/video/math-05.mp4',
        6: 'assets/video/math-06.mp4',
        7: 'assets/video/math-07.mp4',
        8: 'assets/video/math-08.mp4',
        9: 'assets/video/math-09.mp4',
        10: 'assets/video/math-10.mp4',
        11: 'assets/video/math-11.mp4',
        12: 'assets/video/math-12.mp4',
    },
    physics: {
        1: 'assets/video/physics-01.mp4',
        2: 'assets/video/physics-02.mp4',
        3: 'assets/video/physics-03.mp4',
        4: 'assets/video/physics-04.mp4',
        5: 'assets/video/physics-05.mp4',
        6: 'assets/video/physics-06.mp4',
        7: 'assets/video/physics-07.mp4',
        8: 'assets/video/physics-08.mp4',
        9: 'assets/video/physics-09.mp4',
        10: 'assets/video/physics-10.mp4',
    },
    chemistry: {
        1: 'assets/video/chemistry-01.mp4',
        2: 'assets/video/chemistry-02.mp4',
        3: 'assets/video/chemistry-03.mp4',
        4: 'assets/video/chemistry-04.mp4',
        5: 'assets/video/chemistry-05.mp4',
        6: 'assets/video/chemistry-06.mp4',
    },
};

export function unitFile(subjectId: string | undefined, number: number): string | undefined {
    if (!subjectId) return undefined;
    const byUnit = UNIT_FILES[subjectId];
    if (!byUnit) return undefined;
    return byUnit[number];
}

/* A French or English video for the same unit sits next to the Arabic one with the language
   added before the extension: math-01.mp4 -> math-01.fr.mp4. Nothing has to be listed here, so
   a new language file works the moment it is uploaded, with no code change per unit. */
export function unitFileFor(subjectId: string | undefined, number: number, lang: string): string | undefined {
    const base = unitFile(subjectId, number);
    if (!base || lang === 'ar') return undefined;
    if (lang !== 'fr' && lang !== 'en') return undefined;
    return base.replace(/\.mp4$/i, `.${lang}.mp4`);
}

/* What the player tries, in order: the student's own language first, then the Arabic original.
   The player falls back on its own if the localized file is not there yet. */
export function unitVideoSources(subjectId: string | undefined, number: number, lang: string): string[] {
    const base = unitFile(subjectId, number);
    if (!base) return [];
    const localized = unitFileFor(subjectId, number, lang);
    return localized ? [localized, base] : [base];
}
