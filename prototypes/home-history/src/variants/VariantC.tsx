// PROTOTYPE — Variant C: "Ledger".
// Argues: this is a log, not a wellness app. The counter is a small `16:24` in the header,
// the screen is a dense one-line-per-fast table, the Stop control is a sticky footer bar.
// No gestures: long-press a row to enter multi-select and delete several at once.

import { useState } from 'react';
import {
  IonButton,
  IonButtons,
  IonCheckbox,
  IonContent,
  IonFooter,
  IonHeader,
  IonIcon,
  IonNote,
  IonPage,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { trashOutline } from 'ionicons/icons';
import { activeFast, colon, completedFasts, dayShort, time } from '../fakeData';
import { longPress, useNow } from '../prototype/hooks';
import type { VariantProps } from './types';

export const name = 'Ledger';

export function VariantC({ fasts, start, stop, remove, onEdit, onStartEarlier }: VariantProps) {
  const now = useNow(15_000);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const selecting = selected.size > 0;
  const active = activeFast(fasts);
  const done = completedFasts(fasts);

  const toggle = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          {selecting ? (
            <>
              <IonButtons slot="start">
                <IonButton onClick={() => setSelected(new Set())}>Cancel</IonButton>
              </IonButtons>
              <IonTitle size="small">{selected.size} selected</IonTitle>
              <IonButtons slot="end">
                <IonButton
                  color="danger"
                  onClick={() => {
                    selected.forEach(remove);
                    setSelected(new Set());
                  }}
                >
                  <IonIcon icon={trashOutline} slot="icon-only" />
                </IonButton>
              </IonButtons>
            </>
          ) : (
            <>
              <IonTitle size="small">Fasting log</IonTitle>
              <IonNote slot="end" style={{ paddingRight: 14, fontVariantNumeric: 'tabular-nums' }}>
                {active ? (
                  <span style={{ color: 'var(--ion-color-primary)', fontWeight: 700, fontSize: 18 }}>
                    ● {colon(now - active.startedAt)}
                  </span>
                ) : (
                  <span style={{ fontSize: 13 }}>idle</span>
                )}
              </IonNote>
            </>
          )}
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontVariantNumeric: 'tabular-nums' }}>
          <tbody>
            {active && (
              <tr
                onClick={() => onEdit(active)}
                style={{ borderBottom: '1px solid var(--ion-color-step-150)', cursor: 'pointer' }}
              >
                <Cell>{dayShort(active.startedAt)}</Cell>
                <Cell>
                  {time(active.startedAt)} → <span style={{ color: 'var(--ion-color-medium)' }}>running</span>
                </Cell>
                <Cell align="right" bold>
                  {colon(now - active.startedAt)}
                </Cell>
              </tr>
            )}
            {done.map((f) => (
              <tr
                key={f.id}
                {...longPress(() => toggle(f.id))}
                onClick={() => (selecting ? toggle(f.id) : onEdit(f))}
                style={{
                  borderBottom: '1px solid var(--ion-color-step-100)',
                  background: selected.has(f.id) ? 'var(--ion-color-step-100)' : undefined,
                  cursor: 'pointer',
                }}
              >
                <Cell>
                  {selecting && (
                    <IonCheckbox checked={selected.has(f.id)} style={{ marginRight: 8 }} />
                  )}
                  {dayShort(f.startedAt)}
                </Cell>
                <Cell>
                  {time(f.startedAt)} → {time(f.endedAt!)}
                </Cell>
                <Cell align="right" bold>
                  {colon(f.endedAt! - f.startedAt)}
                </Cell>
              </tr>
            ))}
          </tbody>
        </table>
        {done.length === 0 && !active && (
          <div style={{ padding: 24, textAlign: 'center' }}>
            <IonNote>Log is empty.</IonNote>
          </div>
        )}
      </IonContent>

      <IonFooter>
        <IonToolbar>
          {active ? (
            <IonButton expand="block" color="danger" onClick={stop}>
              Stop — {colon(now - active.startedAt)}
            </IonButton>
          ) : (
            <div style={{ display: 'flex', gap: 8, padding: '0 8px' }}>
              <IonButton expand="block" style={{ flex: 1 }} onClick={() => start(Date.now())}>
                Start now
              </IonButton>
              <IonButton expand="block" fill="outline" style={{ flex: 1 }} onClick={onStartEarlier}>
                Start at…
              </IonButton>
            </div>
          )}
        </IonToolbar>
      </IonFooter>
    </IonPage>
  );
}

function Cell({
  children,
  align,
  bold,
}: {
  children: React.ReactNode;
  align?: 'right';
  bold?: boolean;
}) {
  return (
    <td
      style={{
        padding: '11px 14px',
        fontSize: 14,
        textAlign: align ?? 'left',
        fontWeight: bold ? 700 : 400,
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </td>
  );
}
