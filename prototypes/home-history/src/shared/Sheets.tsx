// PROTOTYPE — time entry, shared by all three variants on purpose.
// How editing actually works is still "Not yet specified" on the map; this ticket
// is only about Home and History, so all variants borrow the same rough sheet.

import { useState } from 'react';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonDatetime,
  IonHeader,
  IonItem,
  IonLabel,
  IonModal,
  IonNote,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { type Fast, fromLocalIso, hm, toLocalIso } from '../fakeData';

type EditProps = {
  fast: Fast | null;
  onClose: () => void;
  onSave: (id: string, startedAt: number, endedAt: number | null) => void;
};

export function EditFastSheet({ fast, onClose, onSave }: EditProps) {
  const [start, setStart] = useState<string | null>(null);
  const [end, setEnd] = useState<string | null>(null);

  const startMs = start ? fromLocalIso(start) : (fast?.startedAt ?? 0);
  const endMs = end ? fromLocalIso(end) : fast?.endedAt ?? null;
  const invalid =
    startMs > Date.now()
      ? 'Start is in the future'
      : endMs !== null && endMs < startMs
        ? 'End is before start'
        : null;

  return (
    <IonModal isOpen={!!fast} onDidDismiss={onClose} initialBreakpoint={1} breakpoints={[0, 1]}>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Edit fast</IonTitle>
          <IonButtons slot="end">
            <IonButton
              disabled={!!invalid}
              strong
              onClick={() => {
                if (fast) onSave(fast.id, startMs, endMs);
                setStart(null);
                setEnd(null);
                onClose();
              }}
            >
              Save
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonItem lines="none">
          <IonLabel>Started</IonLabel>
        </IonItem>
        <IonDatetime
          presentation="date-time"
          preferWheel
          value={start ?? (fast ? toLocalIso(fast.startedAt) : undefined)}
          onIonChange={(e) => setStart(String(e.detail.value))}
        />
        {fast?.endedAt !== null && (
          <>
            <IonItem lines="none">
              <IonLabel>Ended</IonLabel>
            </IonItem>
            <IonDatetime
              presentation="date-time"
              preferWheel
              value={end ?? (fast ? toLocalIso(fast.endedAt!) : undefined)}
              onIonChange={(e) => setEnd(String(e.detail.value))}
            />
          </>
        )}
        <IonNote color={invalid ? 'danger' : 'medium'} style={{ display: 'block', padding: 12 }}>
          {invalid ?? (endMs !== null ? `Duration ${hm(endMs - startMs)}` : 'Still running')}
        </IonNote>
      </IonContent>
    </IonModal>
  );
}

type StartProps = {
  open: boolean;
  onClose: () => void;
  onStart: (startedAt: number) => void;
};

export function StartEarlierSheet({ open, onClose, onStart }: StartProps) {
  const [value, setValue] = useState<string | null>(null);
  const ms = value ? fromLocalIso(value) : Date.now();
  const future = ms > Date.now();

  return (
    <IonModal isOpen={open} onDidDismiss={onClose} initialBreakpoint={1} breakpoints={[0, 1]}>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Start earlier</IonTitle>
          <IonButtons slot="end">
            <IonButton
              disabled={future}
              strong
              onClick={() => {
                onStart(ms);
                setValue(null);
                onClose();
              }}
            >
              Start
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonDatetime
          presentation="date-time"
          preferWheel
          max={toLocalIso(Date.now())}
          value={value ?? toLocalIso(Date.now())}
          onIonChange={(e) => setValue(String(e.detail.value))}
        />
        <IonNote color={future ? 'danger' : 'medium'} style={{ display: 'block', padding: 12 }}>
          {future ? 'Start is in the future' : `Already fasting ${hm(Date.now() - ms)}`}
        </IonNote>
      </IonContent>
    </IonModal>
  );
}
