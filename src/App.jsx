import { useState , useEffect } from 'react'
import Calendar from './Calendar';
import './App.css';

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

  function resetExpenseForm(){
    setExpenseName('');
    setExpenseAmount('');
    setError('');
  }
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
    <div className="app-container">
      <header className="app-header">
        <h1>Expense Tracker</h1>
        <p>Track and manage your daily expenses.</p>
      </header>
    
      <section className='summary-grid'>
        <div className='summary-card daily-card'>
          <p className="summary-label">Daily Expenses</p>
          <h2> Rs. {dayTotal.toLocaleString('en-IN')}</h2>
          <p className="summary-description">
            {selectedDate}
          </p>
        </div>

        <div className="summary-card monthly-card">
          <p className="summary-label">Monthly Expenses</p>
          <h2> Rs. {monthTotal.toLocaleString('en-IN')}</h2>
          <p className="summary-description">
            {monthLabel}
          </p>
        </div>

        <div className="summary-card total-card">
          <p className="summary-label">Total Expenses</p>
          <h2>Rs. {total.toLocaleString('en-IN')}</h2>
          <p className='summary-description'> All time</p>
        </div>
      </section>


<section className="expense-panel">

  <div className="panel-header">
    <h2>Add Expense</h2>

    <button
      type="button"
      className="secondary-button"
      onClick={() => setShowCalendar(!showCalendar)}
    >
      {showCalendar ? 'Hide Calendar' : 'Show Calendar'}
    </button>
  </div>

  <p className="selected-date">
    Selected date: {selectedDate}
  </p>

  {/* Calendar */}
  {showCalendar && (
    <Calendar
      selectedDate={selectedDate}
      onSelectDate={(date)=> {
        setSelectedDate(date);
        resetExpenseForm();
      }}
      viewYear={viewYear}
      viewMonth={viewMonth}
      setViewYear={(year) => {
        setViewYear(year);
        resetExpenseForm();
      }}
      setViewMonth={(month) => {
        setViewMonth(month); 
        resetExpenseForm();
      }}
    />
  )}

  {showDaySection ? (
    <>
      {/* Expense form */}
      <form
        className="expense-form"
        onSubmit={(e) => {
          e.preventDefault();
          handleAddExpense();
        }}
        noValidate
      >
        <div className="form-group">
          <label htmlFor="expenseName">
            Expense Name
          </label>

          <input
            id="expenseName"
            type="text"
            value={expenseName}
            onChange={(e) => setExpenseName(e.target.value)}
            placeholder="e.g. Lunch"
          />
        </div>

        <div className="form-group">
          <label htmlFor="expenseAmount">
            Amount (Rs.)
          </label>

          <input
            id="expenseAmount"
            type="number"
            min="1"
            value={expenseAmount}
            onChange={(e) => setExpenseAmount(e.target.value)}
            placeholder="e.g. 150"
          />
        </div>

        <button type="submit" className="primary-button">
          + Add Expense
        </button>
      </form>

      {/* Validation error */}
      {error && (
        <p style={{ color: 'red' }}>{error}</p>
      )}

      
  {/* Daily Transactions */}
  <section className="transaction-section">

  <div className="transaction-header">
    <div>
      <h2>Daily Transactions</h2>
      <p>Expenses for {selectedDate}</p>
    </div>

    <span className="transaction-count">
      {dayExpenses.length}{' '} 
      {dayExpenses.length === 1 ? 'transaction' : 'transactions'}
    </span>
  </div>

  {dayExpenses.length > 0 ? (
    <>
      <div className="table-wrapper">
        <table className="expense-table">

          <thead>
            <tr>
              <th scope="col">Sr. No.</th>
              <th scope="col">Expense Name</th>
              <th scope="col">Amount</th>
              <th scope="col">Action</th>
            </tr>
          </thead>

          <tbody>
            {dayExpenses.map((expense, index) => (
              <tr key={expense.id}>
                <td>{index + 1}</td>

                <td>{expense.name}</td>

                <td>
                  Rs. {expense.amount.toLocaleString('en-IN')}
                </td>

                <td>
                  <button
                    type="button"
                    className="delete-button"
                    onClick={() => handleDeleteExpense(expense.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

      <div className="transaction-total">
        <span>Daily Total</span>
        <strong>
          Rs. {dayTotal.toLocaleString('en-IN')}
        </strong>
      </div>
    </>
      ) : (
        <div className="empty-state">
          <h3>No expenses recorded</h3>
          <p>Add an expense to start tracking your spending.</p>
        </div>
      )}

</section>

      </>
      ) : (
        <p>
          Select a date in {monthLabel} to see or add expenses.
        </p>
      )}

    </section>


        
    </div>
  )
}

export default App
