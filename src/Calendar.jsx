import './Calendar.css';

const monthNames =[
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function formatDate(year, month, day) {
  const m = String(month + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

function Calendar({expenses, selectedDate, onSelectDate, viewMonth, viewYear, setViewMonth, setViewYear}) {
  const now = new Date();
  const today = formatDate(now.getFullYear(), now.getMonth(), now.getDate());

  const isCurrentMonth =
    viewYear === now.getFullYear() && viewMonth === now.getMonth();

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const blanks = Array.from({ length: firstDay });
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const expenseDates= new Set(
    expenses.map((expense) => expense.date)
  );

  function goPrevMonth(){
    if(viewMonth === 0){
      setViewMonth(11);
      setViewYear(viewYear - 1);
    }else{
      setViewMonth(viewMonth - 1);
    }
  }

  function goNextMonth() {
    if(viewMonth === 11){
      setViewMonth(0);
      setViewYear(viewYear + 1);
    }else{
      setViewMonth(viewMonth + 1);
    }
  }
  
return (
  <div className="calendar-container">

    {/* Calendar navigation */}
    <div className="calendar-header">
      <button
        type="button"
        className="calendar-nav-button"
        onClick={goPrevMonth}
        aria-label="Previous month"
      >
        &lt;
      </button>

      <strong className="calendar-month">
        {monthNames[viewMonth]} {viewYear}
      </strong>

      <button
        type="button"
        className="calendar-nav-button"
        onClick={goNextMonth}
        disabled={isCurrentMonth}
        aria-label="Next month"
      >
        &gt;
      </button>
    </div>

    {/* Calendar grid */}
    <div className="calendar-grid">

      {weekDays.map((name) => (
        <div key={name} className="calendar-weekday">
          {name}
        </div>
      ))}

      {blanks.map((_, i) => (
        <div key={'blank' + i} />
      ))}

      {days.map((day) => {
        const dateString = formatDate(
          viewYear,
          viewMonth,
          day
        );

        return (
          <button
            key={day}
            type="button"
            onClick={() => onSelectDate(dateString)}
            disabled={dateString > today}
            aria-pressed={dateString === selectedDate}
            className={`calendar-day
              ${dateString === today ? 'today' : ''}
              ${dateString === selectedDate ? 'selected' : ''}
              ${expenseDates.has(dateString) ? 'has-expense' : ''}
            `}
          >
            {day}
          </button>
        );
      })}

    </div>

    <div className="calendar-footer">
      <span>Selected date: {selectedDate}</span>
      <span>Future dates disabled</span>
    </div>
    <div className="calendar-legend">
      <span className="legend-dot"></span>
      <span>Expenses recorded</span>
    </div>

      </div>
    );
 
}

export default Calendar;