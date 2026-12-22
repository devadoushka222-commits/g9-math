import React, { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { useI18n } from './i18n';

/* The first-visit tour. It walks the student across three screens: it rings the part of the
   page it is talking about, dims the rest, and its "next" button moves the app itself on to
   the next screen, so the student is really taken through rather than told about it.
   Nothing here blocks the app: if a target is missing the card still shows at the bottom. */

export type TourStep = { title: string; body: string; targets: string[] };

type Rect = { top: number; left: number; width: number; height: number };

const PAD = 8;
const CARD_GAP = 14;

function measure(targets: string[]): Rect[] {
    const out: Rect[] = [];
    for (const selector of targets) {
        const nodes = Array.from(document.querySelectorAll(selector));
        for (const node of nodes.slice(0, 1)) {
            const box = node.getBoundingClientRect();
            if (box.width < 4 || box.height < 4) continue;
            out.push({ top: box.top, left: box.left, width: box.width, height: box.height });
        }
    }
    return out;
}

export function Tour({
    steps,
    index,
    onNext,
    onSkip,
}: {
    steps: TourStep[];
    index: number;
    onNext: () => void;
    onSkip: () => void;
}) {
    const { t, lang } = useI18n();
    const [rects, setRects] = useState<Rect[]>([]);
    const [cardHeight, setCardHeight] = useState(190);
    const step = steps[index];
    const last = index === steps.length - 1;

    const remeasure = useCallback(() => {
        if (!step) return;
        setRects(measure(step.targets));
    }, [step]);

    /* bring the target into view, then measure it once the scroll has settled */
    useEffect(() => {
        if (!step) return;
        const node = document.querySelector(step.targets[0]);
        if (node) {
            const box = node.getBoundingClientRect();
            if (box.top < 60 || box.bottom > window.innerHeight - 120) {
                node.scrollIntoView({ block: 'center', inline: 'nearest' });
            }
        }
        let frame = requestAnimationFrame(() => {
            remeasure();
            frame = requestAnimationFrame(remeasure);
        });
        const timer = window.setTimeout(remeasure, 420);
        return () => {
            cancelAnimationFrame(frame);
            window.clearTimeout(timer);
        };
        // the language is in the dependency list on purpose: a switch closes and re-renders the tour
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [step, lang, remeasure]);

    useEffect(() => {
        const onScroll = () => remeasure();
        window.addEventListener('scroll', onScroll, true);
        window.addEventListener('resize', onScroll);
        return () => {
            window.removeEventListener('scroll', onScroll, true);
            window.removeEventListener('resize', onScroll);
        };
    }, [remeasure]);

    useLayoutEffect(() => {
        const card = document.getElementById('g9-tour-card');
        if (card) setCardHeight(card.getBoundingClientRect().height);
    });

    if (!step) return null;

    const viewport = { w: window.innerWidth, h: window.innerHeight };
    const first = rects[0];
    const ring = first
        ? {
              top: first.top - PAD,
              left: first.left - PAD,
              width: first.width + PAD * 2,
              height: first.height + PAD * 2,
          }
        : null;

    /* the card sits under the ring when there is room, above it otherwise, and never leaves the screen */
    let cardTop = viewport.h - cardHeight - 18;
    if (ring) {
        const below = ring.top + ring.height + CARD_GAP;
        const above = ring.top - CARD_GAP - cardHeight;
        if (below + cardHeight < viewport.h - 12) cardTop = below;
        else if (above > 12) cardTop = above;
    }
    cardTop = Math.max(12, Math.min(cardTop, viewport.h - cardHeight - 12));

    return (
        <div className="app-tour" role="dialog" aria-modal="true" aria-label={step.title}>
            <div className="app-tour-dim" onClick={(event) => event.stopPropagation()} />
            {ring && <div className="app-tour-ring" style={{ top: ring.top, left: ring.left, width: ring.width, height: ring.height }} />}
            {rects.slice(1).map((extra, i) => (
                <div
                    key={i}
                    className="app-tour-ring is-quiet"
                    style={{ top: extra.top - PAD, left: extra.left - PAD, width: extra.width + PAD * 2, height: extra.height + PAD * 2 }}
                />
            ))}
            <div className="app-tour-card" id="g9-tour-card" style={{ top: cardTop }} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                <div className="app-tour-head">
                    <span className="app-tour-count">{t('tourStep', { n: index + 1, m: steps.length })}</span>
                    <button type="button" className="app-tour-skip" onClick={onSkip}>
                        {t('tourSkip')}
                    </button>
                </div>
                <p className="app-tour-title">{step.title}</p>
                <p className="app-tour-body">{step.body}</p>
                <div className="app-tour-actions">
                    <button type="button" className="app-tour-next" onClick={onNext}>
                        {last ? t('tourDone') : t('tourNext')}
                    </button>
                </div>
            </div>
        </div>
    );
}
