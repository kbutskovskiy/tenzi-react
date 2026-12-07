import type { DieState, FaceValue } from '../game';

const faces: Record<FaceValue, number[]> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

type DieProps = {
  die: DieState;
  finished: boolean;
  onToggle: (id: number) => void;
};

export default function Die({ die, onToggle, finished }: DieProps) {
  return (
    <button
      type="button"
      className={'die' + (die.held ? ' held' : '')}
      aria-label={'Die ' + (die.id + 1) + ', value ' + die.value}
      aria-pressed={die.held}
      disabled={finished}
      onClick={() => onToggle(die.id)}
    >
      {Array.from({ length: 9 }, (_, i) => (
        <span key={i} className={faces[die.value].includes(i) ? 'pip' : ''} />
      ))}
    </button>
  );
}
