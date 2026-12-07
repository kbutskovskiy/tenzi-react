import Die from './Die';

export default function DiceTray({ dice, held, won, onToggle, onRoll, onNewGame }) {
  return (
    <div className="tabletop">
      <div className="tray">
        <div className="traytop">
          <h2>Dice tray</h2>
          <span>{held} / 10 held</span>
        </div>
        <div className="dice">
          {dice.map((die) => (
            <Die key={die.id} die={die} finished={won} onToggle={onToggle} />
          ))}
        </div>
        <p role="status">
          {won
            ? 'Ten of a kind. You won!'
            : held === 10
              ? 'Release a die to roll again.'
              : 'Held dice stay green.'}
        </p>
        {won ? (
          <button className="primary" onClick={onNewGame}>
            New game
          </button>
        ) : (
          <button className="primary" disabled={held === 10} onClick={onRoll}>
            Roll dice
          </button>
        )}
      </div>
    </div>
  );
}
