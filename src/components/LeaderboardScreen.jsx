import { useRef, useEffect, useState } from 'react';

const DURANGO_IMG = 'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=400&q=80';
const CYBER_IMG = 'https://images.unsplash.com/photo-1719341337948-b36a8802b9ad?w=400&q=80';

function PlayerCard({ name, label, stats, score, isLeader, prevScore }) {
  const scoreRef = useRef(null);
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    if (prevScore !== undefined && prevScore !== score) {
      setAnimKey(k => k + 1);
    }
  }, [score]);

  const initial = label[0].toUpperCase();

  return (
    <div className={`player-card${isLeader && score > 0 ? ' leader' : ''}`}>
      <div className="player-card-glow" />
      <div className="card-top">
        <div className="player-info">
          <div className="player-avatar">{initial}</div>
          <div>
            <div className="player-name">{label}</div>
            {isLeader && score > 0 && <div className="leader-badge">Leading</div>}
          </div>
        </div>
        <div
          key={animKey}
          className={`player-score${animKey > 0 ? ' score-pop' : ''}`}
          ref={scoreRef}
        >
          {score % 1 === 0 ? score : score.toFixed(1)}
        </div>
      </div>
      <div className="card-stats">
        <div className="stat-item">
          <img src={DURANGO_IMG} alt="Durango" className="stat-vehicle-img" />
          <div className="stat-detail">
            <div className="stat-count">{stats.durangos}</div>
            <div className="stat-label">Durangos</div>
          </div>
        </div>
        <div className="stat-item">
          <img src={CYBER_IMG} alt="Cybertruck" className="stat-vehicle-img" />
          <div className="stat-detail">
            <div className="stat-count">{stats.cybertrucks}</div>
            <div className="stat-label">Cybertrucks</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LeaderboardScreen({ todayData, calcScore }) {
  const dadScore = calcScore(todayData.dad);
  const camScore = calcScore(todayData.cameron);
  const total = dadScore + camScore;

  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <div className="screen-enter">
      <div className="leaderboard-section">
        <div style={{ marginBottom: 20 }}>
          <div className="section-label">{dateStr}</div>
          <div style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 900,
            fontSize: 32,
            letterSpacing: '-0.5px',
            lineHeight: 1.1,
          }}>
            Today's<br />
            <span style={{ color: 'var(--accent)' }}>Leaderboard</span>
          </div>
        </div>

        <PlayerCard
          name="dad"
          label="Dad"
          stats={todayData.dad}
          score={dadScore}
          isLeader={dadScore >= camScore}
        />
        <PlayerCard
          name="cameron"
          label="Cameron"
          stats={todayData.cameron}
          score={camScore}
          isLeader={camScore > dadScore}
        />

        {/* Daily total */}
        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 16,
          padding: '14px 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 4,
        }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: 2 }}>
              Combined Today
            </div>
            <div style={{ fontFamily: "'Barlow', sans-serif", fontWeight: 500, fontSize: 14, color: 'var(--text-secondary)' }}>
              {total === 0 ? 'No sightings yet — start spotting!' : `${total % 1 === 0 ? total : total.toFixed(1)} points scored`}
            </div>
          </div>
          <div style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 900,
            fontSize: 40,
            color: total > 0 ? 'var(--text-primary)' : 'var(--text-tertiary)',
            letterSpacing: '-1px',
          }}>
            {total % 1 === 0 ? total : total.toFixed(1)}
          </div>
        </div>

        {/* Scoring rules */}
        <div style={{ marginTop: 16, marginBottom: 4 }}>
          <div className="section-label">Scoring Rules</div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {[
            { img: DURANGO_IMG, name: 'Dodge Durango', pts: '+1 pt' },
            { img: CYBER_IMG, name: 'Tesla Cybertruck', pts: '+0.5 pts' },
          ].map(v => (
            <div key={v.name} style={{
              flex: 1,
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 14,
              padding: '12px',
              overflow: 'hidden',
            }}>
              <img src={v.img} alt={v.name} style={{ width: '100%', height: 52, objectFit: 'cover', borderRadius: 8, marginBottom: 8 }} />
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 13, color: 'var(--text-primary)', marginBottom: 2 }}>{v.name}</div>
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 16, color: 'var(--accent)' }}>{v.pts}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
