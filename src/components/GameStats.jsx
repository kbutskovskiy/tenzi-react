import Timer from './Timer';

export default function GameStats({ game, best }) {
  return (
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
  );
}
