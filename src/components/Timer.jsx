import { useEffect, useState } from 'react';

export default function Timer({ start, finalTime }) {
  const [now, setNow] = useState(start);
  useEffect(() => {
    if (finalTime !== null) return;
    const timer = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(timer);
  }, [start, finalTime]);
  return <strong>{finalTime ?? Math.max(0, Math.floor((now - start) / 1000))}s</strong>;
}
