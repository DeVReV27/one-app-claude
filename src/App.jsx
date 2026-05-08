import { useState } from 'react';
import { LayoutDashboard, CalendarDays, Plus, Sun, Moon } from 'lucide-react';
import LoadingScreen from './components/LoadingScreen';
import LeaderboardScreen from './components/LeaderboardScreen';
import HistoryScreen from './components/HistoryScreen';
import AddScoreModal from './components/AddScoreModal';
import { useGameData, useTheme } from './hooks/useStorage';
import './App.css';

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [tab, setTab] = useState('leaderboard');
  const [showModal, setShowModal] = useState(false);
  const { todayData, addScore, calcScore, getMonthData } = useGameData();
  const { theme, toggle } = useTheme();

  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }).toUpperCase();

  return (
    <>
      {!loaded && <LoadingScreen onDone={() => setLoaded(true)} />}
      <div className="app-shell">
        <div className="top-header">
          <div className="header-logo">One<span>!</span></div>
          <div className="header-date">{dateStr}</div>
          <button className="theme-btn" onClick={toggle} aria-label="Toggle theme">
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
        <div className="screen-content">
          {tab === 'leaderboard'
            ? <LeaderboardScreen key="lb" todayData={todayData} calcScore={calcScore} />
            : <HistoryScreen key="hist" getMonthData={getMonthData} />
          }
        </div>
        <nav className="bottom-nav">
          <button className={`nav-btn${tab === 'leaderboard' ? ' active' : ''}`} onClick={() => setTab('leaderboard')}>
            <LayoutDashboard size={22} />
            <span className="nav-btn-label">Today</span>
          </button>
          <div className="add-btn-wrap">
            <button className="add-btn" onClick={() => setShowModal(true)} aria-label="Log sighting">
              <Plus size={28} strokeWidth={2.5} />
            </button>
          </div>
          <button className={`nav-btn${tab === 'history' ? ' active' : ''}`} onClick={() => setTab('history')}>
            <CalendarDays size={22} />
            <span className="nav-btn-label">History</span>
          </button>
        </nav>
      </div>
      {showModal && (
        <AddScoreModal
          onClose={() => setShowModal(false)}
          onConfirm={(player, vehicle, subtract) => addScore(player, vehicle, subtract)}
        />
      )}
    </>
  );
}
