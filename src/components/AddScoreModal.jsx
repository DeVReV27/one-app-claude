import { useState } from 'react';

// Unsplash real photos
const DURANGO_IMG = 'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=400&q=80';
const CYBER_IMG = 'https://images.unsplash.com/photo-1719341337948-b36a8802b9ad?w=400&q=80';

export default function AddScoreModal({ onClose, onConfirm }) {
  const [player, setPlayer] = useState(null);
  const [vehicle, setVehicle] = useState(null);
  const [action, setAction] = useState('add');

  function handleConfirm() {
    if (!player || !vehicle) return;
    onConfirm(player, vehicle, action === 'subtract');
    onClose();
  }

  const canConfirm = player && vehicle;

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-sheet">
        <div className="modal-handle" />
        <div className="modal-title">Log a Sighting</div>
        <div className="modal-subtitle">Who called it?</div>

        {/* Player select */}
        <div className="player-tabs">
          {['dad', 'cameron'].map(p => (
            <button
              key={p}
              className={`player-tab${player === p ? ' selected' : ''}`}
              onClick={() => setPlayer(p)}
            >
              {p === 'dad' ? 'Dad' : 'Cameron'}
            </button>
          ))}
        </div>

        {/* Action type */}
        <div className="modal-subtitle" style={{ marginTop: 0, marginBottom: 8 }}>What happened?</div>
        <div className="action-type-row">
          <button
            className={`action-type-btn add${action === 'add' ? ' selected' : ''}`}
            onClick={() => setAction('add')}
          >
            ＋ Spotted it
          </button>
          <button
            className={`action-type-btn subtract${action === 'subtract' ? ' selected' : ''}`}
            onClick={() => setAction('subtract')}
          >
            − Wrong call
          </button>
        </div>

        {/* Vehicle select */}
        <div className="modal-subtitle" style={{ marginTop: 4, marginBottom: 10 }}>Which vehicle?</div>
        <div className="vehicle-grid">
          <button
            className={`vehicle-card${vehicle === 'durangos' ? (action === 'subtract' ? ' selected-danger' : ' selected') : ''}`}
            onClick={() => setVehicle('durangos')}
          >
            <img src={DURANGO_IMG} alt="Dodge Durango" className="vehicle-card-img" />
            <div className="vehicle-card-name">Dodge Durango</div>
            <div className="vehicle-card-pts">
              {action === 'subtract' ? '−1 pt' : '+1 pt'}
            </div>
          </button>
          <button
            className={`vehicle-card${vehicle === 'cybertrucks' ? (action === 'subtract' ? ' selected-danger' : ' selected') : ''}`}
            onClick={() => setVehicle('cybertrucks')}
          >
            <img src={CYBER_IMG} alt="Tesla Cybertruck" className="vehicle-card-img" />
            <div className="vehicle-card-name">Tesla Cybertruck</div>
            <div className="vehicle-card-pts">
              {action === 'subtract' ? '−0.5 pts' : '+0.5 pts'}
            </div>
          </button>
        </div>

        <button
          className={`confirm-btn${action === 'subtract' ? ' danger' : ''}`}
          disabled={!canConfirm}
          onClick={handleConfirm}
        >
          {action === 'add' ? 'Log Sighting' : 'Deduct Points'}
        </button>
      </div>
    </div>
  );
}
