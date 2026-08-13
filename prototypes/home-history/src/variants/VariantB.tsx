// PROTOTYPE — Variant B: "Single feed".
// Argues: there is no Home/History split at all. One scrolling page: the active fast is
// the top card, completed fasts continue below it grouped by month. Minute granularity,
// no gestures — every row has an overflow button that opens an action sheet.

import { useState } from 'react';
import {
  IonActionSheet,
  IonBadge,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonItemDivider,
  IonLabel,
  IonList,
  IonNote,
  IonPage,
  IonSegment,
  IonSegmentButton,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { ellipsisHorizontal } from 'ionicons/icons';
import { activeFast, completedFasts, dayShort, hm, monthLabel, time, type Fast } from '../fakeData';
import { useNow } from '../prototype/hooks';
import type { VariantProps } from './types';

export const name = 'Single feed';

export function VariantB({ fasts, start, stop, remove, onEdit, onStartEarlier }: VariantProps) {
  const now = useNow(15_000); // minute granularity: no seconds anywhere
  const [sheetFor, setSheetFor] = useState<Fast | null>(null);
  const [when, setWhen] = useState<'now' | 'earlier'>('now');
  const active = activeFast(fasts);
  const done = completedFasts(fasts);

  let lastMonth = '';

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Fasts</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <IonCard color={active ? 'primary' : undefined}>
          <IonCardContent>
            {active ? (
              <>
                <div style={{ fontSize: 13, opacity: 0.85 }}>Fasting since {time(active.startedAt)}</div>
                <div
                  style={{
                    fontSize: 40,
                    fontWeight: 700,
                    fontVariantNumeric: 'tabular-nums',
                    margin: '6px 0 14px',
                  }}
                >
                  {hm(now - active.startedAt)}
                </div>
                <IonButton expand="block" color="light" onClick={stop}>
                  Stop fast
                </IonButton>
                <IonButton expand="block" fill="clear" color="light" onClick={() => onEdit(active)}>
                  Adjust start time
                </IonButton>
              </>
            ) : (
              <>
                <div style={{ fontSize: 17, fontWeight: 600, marginBottom: 4 }}>
                  {done.length === 0 ? 'Start your first fast' : 'Not fasting'}
                </div>
                <IonNote>
                  {done.length === 0
                    ? 'Nothing recorded yet. Start a fast and it will show up here.'
                    : `Last fast ended ${time(done[0].endedAt!)}.`}
                </IonNote>
                <IonSegment
                  value={when}
                  style={{ margin: '12px 0' }}
                  onIonChange={(e) => setWhen(e.detail.value as 'now' | 'earlier')}
                >
                  <IonSegmentButton value="now">Now</IonSegmentButton>
                  <IonSegmentButton value="earlier">Earlier…</IonSegmentButton>
                </IonSegment>
                <IonButton
                  expand="block"
                  onClick={() => (when === 'now' ? start(Date.now()) : onStartEarlier())}
                >
                  Start fast
                </IonButton>
              </>
            )}
          </IonCardContent>
        </IonCard>

        <IonList>
          {done.map((f) => {
            const month = monthLabel(f.startedAt);
            const header = month !== lastMonth ? month : null;
            lastMonth = month;
            return (
              <div key={f.id}>
                {header && (
                  <IonItemDivider sticky>
                    <IonLabel>{header}</IonLabel>
                  </IonItemDivider>
                )}
                <IonItem>
                  <IonBadge slot="start" color="medium">
                    {dayShort(f.startedAt)}
                  </IonBadge>
                  <IonLabel>
                    <h2>{hm(f.endedAt! - f.startedAt)}</h2>
                    <p>
                      {time(f.startedAt)} → {time(f.endedAt!)}
                    </p>
                  </IonLabel>
                  <IonButtons slot="end">
                    <IonButton fill="clear" onClick={() => setSheetFor(f)}>
                      <IonIcon icon={ellipsisHorizontal} slot="icon-only" />
                    </IonButton>
                  </IonButtons>
                </IonItem>
              </div>
            );
          })}
        </IonList>

        <IonActionSheet
          isOpen={!!sheetFor}
          onDidDismiss={() => setSheetFor(null)}
          header={sheetFor ? `${hm(sheetFor.endedAt! - sheetFor.startedAt)} · ${dayShort(sheetFor.startedAt)}` : ''}
          buttons={[
            {
              text: 'Edit times',
              handler: () => {
                if (sheetFor) onEdit(sheetFor);
              },
            },
            {
              text: 'Delete',
              role: 'destructive',
              handler: () => {
                if (sheetFor) remove(sheetFor.id);
              },
            },
            { text: 'Cancel', role: 'cancel' },
          ]}
        />
      </IonContent>
    </IonPage>
  );
}
