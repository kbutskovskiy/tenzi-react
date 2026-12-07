const blankRecord = { rolls: null, seconds: null };
export const rollValue = () => 1 + Math.floor(Math.random() * 6);

export function startRound() {
  const dice = Array.from({ length: 10 }, (_, id) => ({
    id,
    value: rollValue(),
    held: false,
  }));
  return { dice, rolls: 0, start: Date.now(), seconds: null };
}

export function loadRecord() {
  try {
    const saved = JSON.parse(localStorage.getItem('tenzi-record'));
    if (Number.isInteger(saved?.rolls) && Number.isInteger(saved?.seconds)) return saved;
  } catch {
    /* Storage is optional. */
  }
  return blankRecord;
}
