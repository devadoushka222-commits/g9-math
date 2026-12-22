import React, { useEffect, useState } from 'react';
import { useI18n } from './i18n';

type UpdateFlag = { __g9UpdateReady?: boolean };

/**
 * Soft update notice. index.html signals when a newly deployed bundle has been
 * installed by the service worker; nothing reloads on its own. The bar stays
 * hidden while a lesson video is playing so a student is never pulled out of it.
 */
export function UpdateBar() {
    const { t } = useI18n();
    const [ready, setReady] = useState<boolean>(() => Boolean((window as UpdateFlag).__g9UpdateReady));
    const [playing, setPlaying] = useState(false);

    useEffect(() => {
        const onReady = () => setReady(true);
        const onMedia = (event: Event) => {
            const node = event.target as HTMLElement | null;
            if (!node || node.tagName !== 'VIDEO') return;
            setPlaying(event.type === 'play' && !(node as HTMLVideoElement).paused);
        };
        window.addEventListener('g9-update-ready', onReady);
        document.addEventListener('play', onMedia, true);
        document.addEventListener('pause', onMedia, true);
        document.addEventListener('ended', onMedia, true);
        return () => {
            window.removeEventListener('g9-update-ready', onReady);
            document.removeEventListener('play', onMedia, true);
            document.removeEventListener('pause', onMedia, true);
            document.removeEventListener('ended', onMedia, true);
        };
    }, []);

    if (!ready || playing) return null;

    return (
        <button type="button" className="app-update-bar" onClick={() => window.location.reload()}>
            {t('updateReady')}
        </button>
    );
}
