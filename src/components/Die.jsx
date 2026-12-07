const faces = [[], [4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];

export default function Die({ die, onToggle, finished }) {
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
