import { useState, useEffect } from 'react';

const STORAGE_KEY = 'one_app_data_v1';
const THEME_KEY = 'one_app_theme';

function getTodayKey() {
  return new Date().toISOString().split('T')[0];
}

function getDefaultDay() {
  return {
    dad: { durangos: 0, cybertrucks: 0 },
    cameron: { durangos: 0, cybertrucks: 0 },
  };
}

function calcScore(stats) {
  return (stats.durangos * 1) + (stats.cybertrucks * 0.5);
}

export function useGameData() {
  const [allData, setAllData] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch { return {}; }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allData));
  }, [allData]);

  const todayKey = getTodayKey();
  const todayData = allData[todayKey] || getDefaultDay();

  function addScore(player, vehicle, subtract = false) {
    setAllData(prev => {
      const today = prev[todayKey] ? JSON.parse(JSON.stringify(prev[todayKey])) : getDefaultDay();
      const delta = subtract ? -1 : 1;
      today[player][vehicle] = Math.max(0, (today[player][vehicle] || 0) + delta);
      return { ...prev, [todayKey]: today };
    });
  }

  function getMonthData(year, month) {
    // month is 0-indexed
    const result = {};
    Object.keys(allData).forEach(key => {
      const d = new Date(key + 'T00:00:00');
      if (d.getFullYear() === year && d.getMonth() === month) {
        const day = d.getDate();
        const dayStats = allData[key];
        result[day] = {
          dad: calcScore(dayStats.dad),
          cameron: calcScore(dayStats.cameron),
          raw: dayStats,
        };
      }
    });
    return result;
  }

  return { todayData, addScore, calcScore, allData, getMonthData };
}

export function useTheme() {
  const [theme, setTheme] = useState(() => localStorage.getItem(THEME_KEY) || 'dark');
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);
  const toggle = () => setTheme(t => t === 'dark' ? 'light' : 'dark');
  return { theme, toggle };
}
