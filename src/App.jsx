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
  const [editingId, setEditingId] = useState(null);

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

  const [errors, setErrors] = useState({
    name: '',
    amount: '',
  });

  function resetExpenseForm(){
    setExpenseName('');
    setExpenseAmount('');
    setEditingId(null);

    setErrors({
      name: '',
      amount: '',
    });
  }


  function handleAddExpense(){
    // console.log("Name:", expenseName, "Amount:",expenseAmount);
    //validation for expense name and expense amount fields

  const validationErrors = {
    name: '',
    amount: '',
  };

  const amount = Number(expenseAmount);

  // Validate expense name
  if (expenseName.trim() === '') {
    validationErrors.name = 'Please enter an expense name.';
  }

  // Validate expense amount
  if (expenseAmount.trim() === '') {
    validationErrors.amount = 'Please enter an expense amount.';
  } else if (!Number.isFinite(amount) || amount <= 0) {
    validationErrors.amount = 'Amount must be greater than 0.';
  }

  // Update error state
  setErrors(validationErrors);

  // Stop execution if any validation error exists
  if (validationErrors.name || validationErrors.amount) {
    return;
  }

  if(selectedDate === '' || selectedDate> getToday()) return;

      
  setErrors({
    name: '',
    amount: '',
  });

  if (editingId !== null) {
  // Update existing expense
  setExpenses((prevExpenses) =>
    prevExpenses.map((expense) =>
      expense.id === editingId
        ? {
            ...expense,
            name: expenseName.trim(),
            amount: Number(expenseAmount),
          }
        : expense
    )
  );

  setEditingId(null);
  } else {
    // Add new expense
    const newExpense = {
      id: Date.now(),
      name: expenseName.trim(),
      amount: Number(expenseAmount),
      date: selectedDate,
    };

    setExpenses((prevExpenses) => [
      ...prevExpenses,
      newExpense,
    ]);
  }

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

    if(editingId === idToDelete){
      resetExpenseForm();
    }
  }

  function handleEditExpense(expense){
    setEditingId(expense.id);
    setExpenseName(expense.name);
    setExpenseAmount(String(expense.amount));

    setErrors({
      name: '',
      amount: '',
    });
  }

  function handleCancelEdit(){
    resetExpenseForm();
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
    <h2>{editingId !== null ? "Edit Expense" : "Add Expense"}</h2>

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
      expenses={expenses}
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
            onChange={(e) =>{
              const value = e.target.value;
              setExpenseName(value);

              if(value.trim() !== ''){
                setErrors((prev)  => ({
                  ...prev, 
                  name:'',
                }));
              }
            }}
            placeholder="e.g. Lunch"
          />
          {errors.name && (<p className="field-error"> {errors.name}</p>)}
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
            onChange={(e) => {
              const value = e.target.value;
              setExpenseAmount(value);

              if(
                value.trim() !== '' && Number.isFinite(Number(value)) && Number(value) > 0
              ){
                setErrors((prev) => ({
                  ...prev,
                  amount:'',
                }));
              }
            }}
            placeholder="e.g. 150"
          />
          {errors.amount && (
            <p className="field-error">{errors.amount}</p>
          )

          }
        </div>

        <div className="form-actions">
          <button type="submit" className="primary-button">
            {editingId !== null ? "Update Expense" : "Add Expense"}
          </button>

          {editingId !== null && (
            <button
              type="button"
              className="cancel-button"
              onClick={handleCancelEdit}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
      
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
                  <div className="action-buttons">
                    <button 
                      type="button"
                      className="edit-button"
                      onClick={() => handleEditExpense(expense)}
                    >
                      Edit
                    </button>
                    <button
                        type="button"
                        className="delete-button"
                        onClick={() => handleDeleteExpense(expense.id)}
                    >
                      Delete
                    </button>
                  </div>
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
