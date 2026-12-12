import { useState , useEffect } from 'react'
import Calendar from './Calendar';

function getToday(){
  const d= new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() +1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function App() {
  // 1. expenses
  // 2. expenseName
  // 3. expenseAmount
  const [expenses, setExpenses] = useState(
    () => {
      try{
          const saved = localStorage.getItem('expenses');
          return saved ? JSON.parse(saved) : [];
      } catch{
        return [];
      }
     
    }
  );
  const [expenseName, setExpenseName] = useState('');
  const [expenseAmount, setExpenseAmount] = useState('');
  const [selectedDate, setSelectedDate] = useState(getToday());

  const [showCalendar, setShowCalendar] = useState(false);
  const [viewYear, setViewYear] = useState(new Date().getFullYear());
  const [viewMonth, setViewMonth] = useState(new Date().getMonth());
        
  const dayExpenses = expenses.filter((e) => e.date === selectedDate);
  const dayTotal = dayExpenses.reduce((sum, e) => sum + e.amount, 0);

  const monthPrefix = `${viewYear}-${String(viewMonth + 1).padStart(2,'0')}`; // For e.g. 2026-11
  const monthTotal = expenses
        .filter((e) => e.date && e.date.startsWith(monthPrefix))
        .reduce((sum, e) => sum + e.amount, 0);

  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleString('en-IN',{
        month: 'long',
        year: 'numeric',
  });
  
  const isSelectedInView = selectedDate.startsWith(monthPrefix);
  const showDaySection = !showCalendar || isSelectedInView;

  const [error, setError] = useState('');

  function handleAddExpense(){
    // console.log("Name:", expenseName, "Amount:",expenseAmount);
    //validation for expense name and expense amount fields
    if(Number(expenseAmount) <= 0){
        setError('Amount must be greater than 0.');
        return;
    };
    if(expenseName.trim() === ''){
        setError('Please enter an expense name.');
        return;
    };
    if(selectedDate === '' || selectedDate> getToday()) return;

    setError('');
    const newExpense = {
      id:Date.now(),
      name: expenseName,
      amount:Number(expenseAmount),
      date: selectedDate,
    };
    setExpenses([...expenses, newExpense]);
    setExpenseName('');
    setExpenseAmount('');

  }
  const total = expenses.reduce((sum, expense) => sum + expense.amount,0);

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  },[expenses]);
  
  function handleDeleteExpense(idToDelete){
    const updateExpenses = expenses.filter((expense) => expense.id !== idToDelete);
    setExpenses(updateExpenses);
  }
  return (
    <div>
     <h1>Expense Tracker</h1>

     <button onClick={() => setShowCalendar(!showCalendar)}>
      {showCalendar ? 'Hide Calendar' : 'Show Calendar'}
     </button>
     {showCalendar &&(     
      <Calendar 
        selectedDate={selectedDate} 
        onSelectDate={setSelectedDate} 
        viewYear={viewYear}
        viewMonth={viewMonth}
        setViewYear={setViewYear}
        setViewMonth={setViewMonth}
      />     
      )}
     
     { showDaySection ? (
        <>
        <input type="text" value={expenseName} onChange={(e) => setExpenseName(e.target.value) } placeholder="Expense Name" />
        <input type="number" min="1" value={expenseAmount} onChange={(e) => setExpenseAmount(e.target.value)} placeholder="Expense Amount" />
        <button onClick={handleAddExpense}>Add Expense</button>
        {/*if error(if number <= 0 or no expense name) found then show under both input types */}
        {error && <p style={{color: 'red'}}> {error} </p>}  

        <ul style={{listStyle: 'none', padding:0}}>
            {dayExpenses.map((expense)=>(
                <li key={expense.id}>
                    {expense.name} = {expense.amount} Rs. {' '}
                    <button onClick={() => handleDeleteExpense(expense.id)}>Delete</button>
                </li>
            )
        )}
        </ul>
        {dayExpenses.length === 0 && <p>No Expenses on this day.</p>}
        <h3>Spent on {selectedDate}: Rs. {dayTotal}</h3>
        </>
        ) : (
            <p>Select a date in {monthLabel} to see or add expenses.</p>
        )}

        <h4>Spent in {monthLabel}: Rs. {monthTotal}</h4>
        <h2>Total Expenses Amount Rs. {total}</h2>
    </div>
  )
}

export default App
