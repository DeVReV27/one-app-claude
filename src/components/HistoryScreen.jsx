import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

export default function HistoryScreen({ getMonthData }) {
  const now = new Date();
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth());
  const [selectedDay, setSelectedDay] = useState(null);

  const monthData = getMonthData(viewYear, viewMonth);

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  function prevMonth() {
    if (viewMonth === 0) { setViewYear(y => y - 1); setViewMonth(11); }
    else setViewMonth(m => m - 1);
    setSelectedDay(null);
  }
  function nextMonth() {
    if (viewMonth === 11) { setViewYear(y => y + 1); setViewMonth(0); }
    else setViewMonth(m => m + 1);
    setSelectedDay(null);
  }

  const todayDay = now.getDate();
  const isCurrentMonth = viewYear === now.getFullYear() && viewMonth === now.getMonth();

  // Build calendar cells
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const selectedData = selectedDay ? monthData[selectedDay] : null;

  return (
    <div className="screen-enter">
      <div className="history-screen">
        <div className="month-nav">
          <button className="month-arrow" onClick={prevMonth}><ChevronLeft size={16} /></button>
          <div className="month-title">{MONTHS[viewMonth]} {viewYear}</div>
          <button className="month-arrow" onClick={nextMonth}><ChevronRight size={16} /></button>
        </div>

        {/* Day headers */}
        <div className="calendar-grid">
          {DAYS.map(d => (
            <div key={d} className="cal-header">{d}</div>
          ))}
        </div>

        {/* Day cells */}
        <div className="calendar-grid">
          {cells.map((day, i) => {
            if (!day) return <div key={`e${i}`} className="cal-day empty" />;
            const hasData = !!monthData[day];
            const isToday = isCurrentMonth && day === todayDay;
            const isSelected = selectedDay === day;
            return (
              <button
                key={day}
                className={`cal-day${hasData ? ' has-data' : ''}${isToday ? ' today' : ''}${isSelected ? ' selected' : ''}`}
                onClick={() => setSelectedDay(isSelected ? null : day)}
              >
                <div className="cal-day-num">{day}</div>
                {hasData && (
                  <div className="cal-dots">
                    <div className="cal-dot" />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Selected day detail */}
        {selectedDay && (
          <div className="day-detail-card">
            {selectedData ? (
              <>
                <div className="day-detail-title">
                  {MONTHS[viewMonth]} {selectedDay}, {viewYear}
                </div>
                {[
                  { name: 'Dad', score: selectedData.dad },
                  { name: 'Cameron', score: selectedData.cameron },
                ].sort((a, b) => b.score - a.score).map((p, idx) => (
                  <div key={p.name} className="day-result-row">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <div className="day-result-name">{p.name}</div>
                      {idx === 0 && selectedData.dad !== selectedData.cameron && (
                        <div className="day-winner-badge">Winner</div>
                      )}
                    </div>
                    <div className="day-result-score">
                      {p.score % 1 === 0 ? p.score : p.score.toFixed(1)}
                    </div>
                  </div>
                ))}
                {selectedData.dad === selectedData.cameron && (
                  <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-tertiary)', paddingTop: 8 }}>
                    🤝 It's a tie!
                  </div>
                )}
              </>
            ) : (
              <div className="no-data-msg">No sightings recorded on this day.</div>
            )}
          </div>
        )}

        {Object.keys(monthData).length === 0 && (
          <div style={{ textAlign: 'center', color: 'var(--text-tertiary)', fontSize: 14, padding: '32px 0' }}>
            No sightings logged this month yet.
          </div>
        )}
      </div>
    </div>
  );
}
