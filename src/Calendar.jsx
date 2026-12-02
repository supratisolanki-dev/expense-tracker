import { useState } from 'react';

function formatDate(year, month, day) {
  const m = String(month + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

function Calendar({ selectedDate, onSelectDate }) {
  const [viewYear, setViewYear] = useState(new Date().getFullYear());
  const [viewMonth, setViewMonth] = useState(new Date().getMonth());

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDay = new Date(viewYear, viewMonth, 1).getDay();

  const blanks = Array.from({ length: firstDay });
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <div>
      <h3>{viewMonth + 1} / {viewYear}</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
        {blanks.map((_, i) => <div key={'blank' + i} />)}
        {days.map((day) => {
          const dateString = formatDate(viewYear, viewMonth, day);
          return (
            <button
              key={day}
              onClick={() => onSelectDate(dateString)}
              style={dateString === selectedDate ? { border: '2px solid dodgerblue' } : {}}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default Calendar;