import { useState } from 'react';
import { loadRecord, rollValue, startRound } from '../game';
import DiceTray from './DiceTray';
import GameStats from './GameStats';

export default function Tenzi() {
  const [game, setGame] = useState(startRound);
  const [best, setBest] = useState(loadRecord);
  const won = game.seconds !== null;
  const held = game.dice.filter((die) => die.held).length;

  function toggle(id: number) {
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
    if (seconds !== null) {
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
        <GameStats game={game} best={best} />
      </div>
      <DiceTray
        dice={game.dice}
        held={held}
        won={won}
        onToggle={toggle}
        onRoll={roll}
        onNewGame={() => setGame(startRound())}
      />
    </section>
  );
}
