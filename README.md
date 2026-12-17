# Expense Tracker

A simple expense tracker built with React. Add expenses for any date, view them on a calendar, and see daily and monthly totals.

## Features

- Add and delete expenses with a name, amount and date
- Calendar view with month navigation (past dates only)
- Daily total and monthly total
- Input validation with clear error messages
- Data is saved in the browser using localStorage, so it stays after a refresh

## Built With

- React
- Vite
- JavaScript (ES6+)
- localStorage

## Run Locally

```bash
git clone https://github.com/supratisolanki-dev/expense-tracker.git
cd expense-tracker
npm install
npm run dev
```

## What I Learned

- Managing state with `useState` and saving it with `useEffect`
- Lifting state up so the calendar and the page share the same month
- Filtering and summing data with `.filter()` and `.reduce()`

## Author

Suprati Solanki
[GitHub](https://github.com/supratisolanki-dev) | [LinkedIn](https://www.linkedin.com/in/suprati-solanki)