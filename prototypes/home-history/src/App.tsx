// PROTOTYPE — three variants of Home + History on one route, switchable via ?variant=.
// Issue #2. State is in memory only; nothing is persisted.

import { useState } from 'react';
import { IonApp } from '@ionic/react';
import { activeFast, seed, type Fast } from './fakeData';
import { useVariant } from './prototype/hooks';
import { PrototypeSwitcher } from './prototype/PrototypeSwitcher';
import { EditFastSheet, StartEarlierSheet } from './shared/Sheets';
import { VariantA } from './variants/VariantA';
import { VariantB } from './variants/VariantB';
import { VariantC } from './variants/VariantC';

const SWITCHER_HEIGHT = 92;

export default function App() {
  const [variant, setVariant] = useVariant();
  const [fasts, setFasts] = useState<Fast[]>(seed);
  const [editing, setEditing] = useState<Fast | null>(null);
  const [startingEarlier, setStartingEarlier] = useState(false);

  const start = (startedAt: number) =>
    setFasts((prev) =>
      // at most one active fast — application-enforced, per the map
      activeFast(prev) ? prev : [...prev, { id: `n${prev.length}`, startedAt, endedAt: null }],
    );

  const stop = () =>
    setFasts((prev) => prev.map((f) => (f.endedAt === null ? { ...f, endedAt: Date.now() } : f)));

  const remove = (id: string) => setFasts((prev) => prev.filter((f) => f.id !== id));

  const save = (id: string, startedAt: number, endedAt: number | null) =>
    setFasts((prev) => prev.map((f) => (f.id === id ? { ...f, startedAt, endedAt } : f)));

  const props = {
    fasts,
    start,
    stop,
    remove,
    onEdit: setEditing,
    onStartEarlier: () => setStartingEarlier(true),
  };

  const active = activeFast(fasts);
  const stateLine = `${fasts.length} fasts · ${active ? `active since ${new Date(active.startedAt).toLocaleTimeString()}` : 'no active fast'}`;

  return (
    <>
      <div style={{ position: 'relative', height: `calc(100dvh - ${SWITCHER_HEIGHT}px)` }}>
        <IonApp>
          {variant === 'A' && <VariantA {...props} />}
          {variant === 'B' && <VariantB {...props} />}
          {variant === 'C' && <VariantC {...props} />}
          <EditFastSheet fast={editing} onClose={() => setEditing(null)} onSave={save} />
          <StartEarlierSheet
            open={startingEarlier}
            onClose={() => setStartingEarlier(false)}
            onStart={start}
          />
        </IonApp>
      </div>
      <PrototypeSwitcher
        current={variant}
        onChange={setVariant}
        onReseed={() => setFasts(seed())}
        state={stateLine}
      />
    </>
  );
}
