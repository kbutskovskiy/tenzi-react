import { useEffect, useState } from 'react';

const faces = [[], [4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];
const blankRecord = { rolls: null, seconds: null };
const rollValue = () => 1 + Math.floor(Math.random() * 6);

function startRound() {
  const dice = Array.from({ length: 10 }, (_, id) => ({
    id,
    value: rollValue(),
    held: false,
  }));
  return { dice, rolls: 0, start: Date.now(), seconds: null };
}
function loadRecord() {
  try {
    const saved = JSON.parse(localStorage.getItem('tenzi-record'));
    if (Number.isInteger(saved?.rolls) && Number.isInteger(saved?.seconds)) return saved;
  } catch {
    /* Storage is optional. */
  }
  return blankRecord;
}
function Timer({ start, finalTime }) {
  const [now, setNow] = useState(start);
  useEffect(() => {
    if (finalTime !== null) return;
    const timer = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(timer);
  }, [start, finalTime]);
  return <strong>{finalTime ?? Math.max(0, Math.floor((now - start) / 1000))}s</strong>;
}
function Die({ die, onToggle, finished }) {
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
export default function Tenzi() {
  const [game, setGame] = useState(startRound);
  const [best, setBest] = useState(loadRecord);
  const won = game.seconds !== null;
  const held = game.dice.filter((die) => die.held).length;

  function toggle(id) {
    setGame((previous) => ({
      ...previous,
      dice: previous.dice.map((die) => (die.id === id ? { ...die, held: !die.held } : die)),
    }));
  }
  function roll() {
    if (won || held === game.dice.length) return;
    const dice = game.dice.map((die) => (die.held ? die : { ...die, value: rollValue() }));
    const rolls = game.rolls + 1;
    const matched = dice.every((die) => die.value === dice[0].value);
    const seconds = matched ? Math.floor((Date.now() - game.start) / 1000) : null;
    setGame({ ...game, rolls, dice, seconds });
    if (matched) {
      const record = {
        rolls: Math.min(best.rolls ?? Infinity, rolls),
        seconds: Math.min(best.seconds ?? Infinity, seconds),
      };
      setBest(record);
      try {
        localStorage.setItem('tenzi-record', JSON.stringify(record));
      } catch {
        /* Records still work for this session. */
      }
    }
  }
  return (
    <section className="layout">
      <div className="intro">
        <h1>
          Tenzi<span>.</span>
        </h1>
        <p>
          Roll ten dice until they all show the same number. Click a die to hold it between
          rolls.
        </p>
        <dl className="stats">
          <div>
            <dt>Rolls</dt>
            <dd>{game.rolls}</dd>
          </div>
          <div>
            <dt>Time</dt>
            <dd>
              <Timer key={game.start} start={game.start} finalTime={game.seconds} />
            </dd>
          </div>
          <div>
            <dt>Best rolls</dt>
            <dd>{best.rolls ?? '—'}</dd>
          </div>
          <div>
            <dt>Best time</dt>
            <dd>{best.seconds === null ? '—' : best.seconds + 's'}</dd>
          </div>
        </dl>
      </div>
      <div className="tabletop">
        <div className="tray">
          <div className="traytop">
            <h2>Dice tray</h2>
            <span>{held} / 10 held</span>
          </div>
          <div className="dice">
            {game.dice.map((die) => (
              <Die key={die.id} die={die} finished={won} onToggle={toggle} />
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
            <button className="primary" onClick={() => setGame(startRound())}>
              New game
            </button>
          ) : (
            <button className="primary" disabled={held === 10} onClick={roll}>
              Roll dice
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
