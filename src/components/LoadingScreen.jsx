import { useEffect, useState } from 'react';

export default function LoadingScreen({ onDone }) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setExiting(true), 1600);
    const t2 = setTimeout(() => onDone(), 2200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onDone]);

  return (
    <div className={`loading-screen${exiting ? ' exit' : ''}`}>
      <div className="loading-logo">
        <div className="loading-word">
          One<span className="loading-exclaim">!</span>
        </div>
        <div className="loading-tagline">Spot it. Call it. Win.</div>
        <div className="loading-bar-wrap">
          <div className="loading-bar-fill" />
        </div>
      </div>
    </div>
  );
}
