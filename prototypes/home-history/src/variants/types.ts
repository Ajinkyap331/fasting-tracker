import type { Fast } from '../fakeData';

export type VariantProps = {
  fasts: Fast[];
  start: (startedAt: number) => void;
  stop: () => void;
  remove: (id: string) => void;
  onEdit: (fast: Fast) => void;
  onStartEarlier: () => void;
};
