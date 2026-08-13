// PROTOTYPE — Variant A: "Dial + tabs".
// Argues: Home is one big live dial (seconds), History is a separate tab,
// swipe-to-delete on rows, custom past start hidden behind a FAB that expands.

import { useState } from 'react';
import {
  IonButton,
  IonContent,
  IonFab,
  IonFabButton,
  IonFabList,
  IonHeader,
  IonIcon,
  IonItem,
  IonItemOption,
  IonItemOptions,
  IonItemSliding,
  IonLabel,
  IonList,
  IonNote,
  IonPage,
  IonSegment,
  IonSegmentButton,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { createOutline, play, timeOutline, trashOutline } from 'ionicons/icons';
import { activeFast, completedFasts, dayLong, hms, hm, time } from '../fakeData';
import { useNow } from '../prototype/hooks';
import type { VariantProps } from './types';

export const name = 'Dial + tabs';

export function VariantA({ fasts, start, stop, remove, onEdit, onStartEarlier }: VariantProps) {
  const [tab, setTab] = useState<'home' | 'history'>('home');
  const now = useNow(1000); // seconds granularity
  const active = activeFast(fasts);
  const elapsed = active ? now - active.startedAt : 0;
  const fraction = Math.min(1, elapsed / (24 * 3600_000));

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>{tab === 'home' ? 'Fast' : 'History'}</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        {tab === 'home' ? (
          <div
            style={{
              minHeight: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 20,
              padding: 24,
            }}
          >
            <Ring fraction={active ? fraction : 0} dim={!active}>
              <div style={{ fontSize: 30, fontVariantNumeric: 'tabular-nums', fontWeight: 600 }}>
                {active ? hms(elapsed) : '0h 00m 00s'}
              </div>
              <div style={{ fontSize: 13, color: 'var(--ion-color-medium)', marginTop: 6 }}>
                {active ? 'fasting' : 'no fast running'}
              </div>
            </Ring>

            {active ? (
              <>
                <IonButton fill="clear" size="small" onClick={() => onEdit(active)}>
                  <IonIcon icon={createOutline} slot="start" />
                  started {time(active.startedAt)}
                </IonButton>
                <IonButton expand="block" color="danger" style={{ width: 220 }} onClick={stop}>
                  Stop fast
                </IonButton>
              </>
            ) : (
              <IonNote>Use the button below to start.</IonNote>
            )}
          </div>
        ) : (
          <IonList>
            {completedFasts(fasts).map((f) => (
              <IonItemSliding key={f.id}>
                <IonItem button detail={false} onClick={() => onEdit(f)}>
                  <IonLabel>
                    <h2 style={{ fontWeight: 600 }}>{hm(f.endedAt! - f.startedAt)}</h2>
                    <p>
                      {dayLong(f.startedAt)} · {time(f.startedAt)} → {time(f.endedAt!)}
                    </p>
                  </IonLabel>
                </IonItem>
                <IonItemOptions side="end">
                  <IonItemOption onClick={() => onEdit(f)}>
                    <IonIcon icon={createOutline} slot="icon-only" />
                  </IonItemOption>
                  <IonItemOption color="danger" onClick={() => remove(f.id)}>
                    <IonIcon icon={trashOutline} slot="icon-only" />
                  </IonItemOption>
                </IonItemOptions>
              </IonItemSliding>
            ))}
            {completedFasts(fasts).length === 0 && (
              <IonItem lines="none">
                <IonLabel className="ion-text-center">
                  <IonNote>No fasts recorded yet.</IonNote>
                </IonLabel>
              </IonItem>
            )}
          </IonList>
        )}

        {tab === 'home' && !active && (
          <IonFab slot="fixed" vertical="bottom" horizontal="center">
            <IonFabButton>
              <IonIcon icon={play} />
            </IonFabButton>
            <IonFabList side="top">
              <IonFabButton onClick={() => start(Date.now())} title="Start now">
                <IonIcon icon={play} />
              </IonFabButton>
              <IonFabButton onClick={onStartEarlier} title="Start earlier">
                <IonIcon icon={timeOutline} />
              </IonFabButton>
            </IonFabList>
          </IonFab>
        )}
      </IonContent>

      <IonToolbar>
        <IonSegment value={tab} onIonChange={(e) => setTab(e.detail.value as 'home' | 'history')}>
          <IonSegmentButton value="home">Home</IonSegmentButton>
          <IonSegmentButton value="history">History</IonSegmentButton>
        </IonSegment>
      </IonToolbar>
    </IonPage>
  );
}

function Ring({
  fraction,
  dim,
  children,
}: {
  fraction: number;
  dim: boolean;
  children: React.ReactNode;
}) {
  const r = 110;
  const c = 2 * Math.PI * r;
  return (
    <div style={{ position: 'relative', width: 260, height: 260, opacity: dim ? 0.4 : 1 }}>
      <svg width="260" height="260" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx="130" cy="130" r={r} fill="none" stroke="var(--ion-color-light-shade)" strokeWidth="14" />
        <circle
          cx="130"
          cy="130"
          r={r}
          fill="none"
          stroke="var(--ion-color-primary)"
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - fraction)}
        />
      </svg>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {children}
      </div>
    </div>
  );
}
