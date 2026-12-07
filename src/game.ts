const values = [1, 2, 3, 4, 5, 6] as const;
export type FaceValue = (typeof values)[number];

export type DieState = {
  id: number;
  value: FaceValue;
  held: boolean;
};

export type Round = {
  dice: DieState[];
  rolls: number;
  start: number;
  seconds: number | null;
};

export type BestScores = {
  rolls: number | null;
  seconds: number | null;
};

export function rollValue(): FaceValue {
  return values[Math.floor(Math.random() * values.length)];
}

export function startRound(): Round {
  const dice = Array.from({ length: 10 }, (_, id) => ({
    id,
    value: rollValue(),
    held: false,
  }));
  return { dice, rolls: 0, start: Date.now(), seconds: null };
}

export function loadRecord(): BestScores {
  const empty = { rolls: null, seconds: null };
  try {
    const raw = localStorage.getItem('tenzi-record');
    if (!raw) return empty;
    const saved: unknown = JSON.parse(raw);
    if (typeof saved !== 'object' || saved === null) return empty;
    if (!('rolls' in saved) || !('seconds' in saved)) return empty;
    const { rolls, seconds } = saved;
    if (typeof rolls === 'number' && Number.isInteger(rolls) &&
        typeof seconds === 'number' && Number.isInteger(seconds)) {
      return { rolls, seconds };
    }
  } catch {
    return empty;
  }
  return empty;
}
