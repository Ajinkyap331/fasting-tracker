// PROTOTYPE plumbing — the floating variant bar. Never ships.

import { VARIANTS, type VariantKey } from './hooks';

const NAMES: Record<VariantKey, string> = {
  A: 'Dial + tabs',
  B: 'Single feed',
  C: 'Ledger',
};

type Props = {
  current: VariantKey;
  onChange: (v: VariantKey) => void;
  onReseed: () => void;
  state: string;
};

export function PrototypeSwitcher({ current, onChange, onReseed, state }: Props) {
  if (import.meta.env.PROD) return null;
  const i = VARIANTS.indexOf(current);
  const step = (d: number) => onChange(VARIANTS[(i + d + VARIANTS.length) % VARIANTS.length]);

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 12,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 99999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 6,
        fontFamily: 'ui-monospace, monospace',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          background: '#111',
          color: '#fff',
          border: '2px solid #ff2d55',
          borderRadius: 999,
          padding: '6px 8px',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          boxShadow: '0 6px 24px rgba(0,0,0,.45)',
          pointerEvents: 'auto',
        }}
      >
        <button onClick={() => step(-1)} style={btn} aria-label="Previous variant">
          ←
        </button>
        <span style={{ fontSize: 12, minWidth: 150, textAlign: 'center' }}>
          {current} — {NAMES[current]}
        </span>
        <button onClick={() => step(1)} style={btn} aria-label="Next variant">
          →
        </button>
        <button onClick={onReseed} style={{ ...btn, width: 'auto', padding: '0 10px', fontSize: 11 }}>
          Reseed
        </button>
      </div>
      <div
        style={{
          background: 'rgba(17,17,17,.85)',
          color: '#8affc1',
          borderRadius: 8,
          padding: '3px 8px',
          fontSize: 11,
          maxWidth: '90vw',
        }}
      >
        {state}
      </div>
    </div>
  );
}

const btn: React.CSSProperties = {
  background: '#ff2d55',
  color: '#fff',
  border: 'none',
  borderRadius: 999,
  width: 26,
  height: 26,
  cursor: 'pointer',
  fontSize: 14,
  lineHeight: 1,
};
