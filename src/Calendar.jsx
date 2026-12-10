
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

function Calendar({ selectedDate, onSelectDate, viewMonth, viewYear, setViewMonth, setViewYear}) {
  const now = new Date();
  const today = formatDate(now.getFullYear(), now.getMonth(), now.getDate());

  const isCurrentMonth =
    viewYear === now.getFullYear() && viewMonth === now.getMonth();

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const blanks = Array.from({ length: firstDay });
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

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
    <div>
      <div>
        <button onClick={goPrevMonth}>&lt;</button>
        <strong> {monthNames[viewMonth]}  {viewYear} </strong>
        <button onClick={goNextMonth} disabled={isCurrentMonth}>&gt;</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
        {weekDays.map((name) => (
          <div key={name} style={{textAlign: 'center'}}>
            <strong> {name} </strong>
          </div>
        ))}

        {blanks.map((_, i) => <div key={'blank' + i} />)}
        {days.map((day) => {
          const dateString = formatDate(viewYear, viewMonth, day);
          return (
            <button
              key={day}
              onClick={() => onSelectDate(dateString)}
              disabled={dateString > today}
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