// PROTOTYPE plumbing — variant switching and the tick that drives the live counter.

import { useEffect, useState } from 'react';

/**
 * Re-renders on an interval so `Date.now() - startedAt` is re-read from the clock.
 * Deliberately not an accumulating tick counter: the real app must resync from
 * `startedAt` on resume (see the map's "no background execution" note).
 */
export function useNow(intervalMs: number): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs);
    const onVisible = () => document.visibilityState === 'visible' && setNow(Date.now());
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [intervalMs]);
  return now;
}

export const VARIANTS = ['A', 'B', 'C'] as const;
export type VariantKey = (typeof VARIANTS)[number];

const readVariant = (): VariantKey => {
  const v = new URLSearchParams(window.location.search).get('variant')?.toUpperCase();
  return (VARIANTS as readonly string[]).includes(v ?? '') ? (v as VariantKey) : 'A';
};

/** Variant lives in `?variant=` so a link is shareable and reload-stable. */
export function useVariant(): [VariantKey, (v: VariantKey) => void] {
  const [variant, setVariant] = useState(readVariant);

  const go = (v: VariantKey) => {
    const url = new URL(window.location.href);
    url.searchParams.set('variant', v);
    window.history.replaceState(null, '', url);
    setVariant(v);
  };

  useEffect(() => {
    const onPop = () => setVariant(readVariant());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      const el = document.activeElement;
      if (el?.closest('input, textarea, [contenteditable], ion-datetime, ion-input, ion-modal')) return;
      const i = VARIANTS.indexOf(variant);
      const next = e.key === 'ArrowRight' ? (i + 1) % VARIANTS.length : (i - 1 + VARIANTS.length) % VARIANTS.length;
      go(VARIANTS[next]);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [variant]);

  return [variant, go];
}

/** Long-press without pulling in a gesture library. */
export function longPress(onLongPress: () => void, ms = 450) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const start = () => {
    timer = setTimeout(onLongPress, ms);
  };
  const cancel = () => timer && clearTimeout(timer);
  return {
    onPointerDown: start,
    onPointerUp: cancel,
    onPointerLeave: cancel,
    onPointerCancel: cancel,
  };
}
