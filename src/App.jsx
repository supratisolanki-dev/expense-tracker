import { useState , useEffect } from 'react'
import Calendar from './Calendar';

function App() {
  // 1. expenses
  // 2. expenseName
  // 3. expenseAmount
  const [expenses, setExpenses] = useState(
    () => {
      const saved = localStorage.getItem('expenses');
      return saved ? JSON.parse(saved) : [];
    }
  );
  const [expenseName, setExpenseName] = useState('');
  const [expenseAmount, setExpenseAmount] = useState('');
  const [selectedDate, setSelectedDate] = useState(getToday());

  const dayExpenses = expenses.filter((e) => e.date === selectedDate);
  const dayTotal = dayExpenses.reduce((sum, e) => sum + e.amount, 0);

  const [showCalendar, setShowCalendar] = useState(false);


  function getToday(){
    const d= new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() +1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
  function handleAddExpense(){
    // console.log("Name:", expenseName, "Amount:",expenseAmount);
    if(expenseName.trim() === '' || expenseAmount.trim() === '') return;
    if(selectedDate === '' || selectedDate> getToday()) return;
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
      expenses={expenses}
      selectedDate={selectedDate} 
      onSelectDate={setSelectedDate} 
      />     
      )}
     <input type="text" value={expenseName} onChange={(e) => setExpenseName(e.target.value)} placeholder='Expense Name'/>
     <input type="number" value={expenseAmount} onChange={(e) =>  setExpenseAmount(e.target.value)} placeholder='Expense Amount'/>
     <button onClick={handleAddExpense}>Add Expense</button>

      <ul>
      {dayExpenses.map((expense) => (
        <li key={expense.id}>
          {expense.name}  -  {expense.amount} Rupees 
          <button onClick={() => handleDeleteExpense(expense.id)}>Delete</button>
        </li>
      ))}
      </ul>
      {dayExpenses.length === 0 && <p> No expenses on this day.</p>}
      <h3>Spent on {selectedDate}: Rupees {dayTotal}</h3> 
      <h2>Total Expenses Amount (till now) Rupees {total}</h2>
    </div>
  )
}

export default App
