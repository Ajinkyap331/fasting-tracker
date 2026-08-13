// PROTOTYPE — fake data. No persistence: state lives in memory and dies on reload.

export type Fast = {
  id: string;
  startedAt: number; // UTC epoch ms
  endedAt: number | null; // null = the one active fast
};

const HOUR = 3600_000;

/** An active fast running for 16h 24m, plus seven completed ones over the last two weeks. */
export function seed(): Fast[] {
  const now = Date.now();
  const completed: Array<[number, number]> = [
    [38, 16.4],
    [62, 18.1],
    [86, 13.75],
    [110, 20.5],
    [134, 8.25],
    [206, 23.9],
    [230, 16],
  ];
  return [
    { id: 'active', startedAt: now - 16.4 * HOUR, endedAt: null },
    ...completed.map(([hoursAgo, length], i) => ({
      id: `f${i}`,
      startedAt: now - hoursAgo * HOUR,
      endedAt: now - hoursAgo * HOUR + length * HOUR,
    })),
  ];
}

export const activeFast = (fasts: Fast[]) => fasts.find((f) => f.endedAt === null);

export const completedFasts = (fasts: Fast[]) =>
  fasts.filter((f) => f.endedAt !== null).sort((a, b) => b.startedAt - a.startedAt);

// --- formatting: each variant picks a different one on purpose (feeds issue #3) ---

/** `16h 24m` */
export function hm(ms: number): string {
  const m = Math.max(0, Math.floor(ms / 60_000));
  return `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`;
}

/** `16h 24m 09s` */
export function hms(ms: number): string {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(s / 3600)}h ${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}m ${String(
    s % 60,
  ).padStart(2, '0')}s`;
}

/** `16:24` */
export function colon(ms: number): string {
  const m = Math.max(0, Math.floor(ms / 60_000));
  return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
}

export const time = (ms: number) =>
  new Date(ms).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

export const dayShort = (ms: number) =>
  new Date(ms).toLocaleDateString([], { day: 'numeric', month: 'short' });

export const dayLong = (ms: number) =>
  new Date(ms).toLocaleDateString([], { weekday: 'short', day: 'numeric', month: 'long' });

export const monthLabel = (ms: number) =>
  new Date(ms).toLocaleDateString([], { month: 'long', year: 'numeric' });

/** ISO string in local time, which is what `ion-datetime` wants as a value. */
export function toLocalIso(ms: number): string {
  const d = new Date(ms - new Date(ms).getTimezoneOffset() * 60_000);
  return d.toISOString().slice(0, 16);
}

export const fromLocalIso = (iso: string) => new Date(iso).getTime();
