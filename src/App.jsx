import { useState } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useSettings } from './hooks/useSettings';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import Summary from './components/Summary';
import CategoryChart from './components/CategoryChart';
import SettingsPanel from './components/SettingsPanel';
import './App.css';

export default function App() {
  const [expenses, setExpenses] = useLocalStorage('expense-tracker-expenses', []);
  const settings = useSettings();
  const [isDarkMode, setIsDarkMode] = useLocalStorage('app-darkMode', false);
  const [editingExpense, setEditingExpense] = useState(null);

  // Add / Edit / Delete Logic
  const handleAddExpense = (expense) => setExpenses((prev) => [...prev, expense]);
  const handleUpdateExpense = (updatedExpense) => {
    setExpenses((prev) => prev.map(e => e.id === updatedExpense.id ? updatedExpense : e));
    setEditingExpense(null);
  };
  const handleDeleteExpense = (id) => setExpenses((prev) => prev.filter((e) => e.id !== id));
  
  const handleAddCategory = (newCat) => {
    settings.setCustomCategories([...settings.customCategories, newCat]);
  };

  const handleUpdateSetting = (key, value) => {
    if (key === 'userName') settings.setUserName(value);
    if (key === 'currency') settings.setCurrency(value);
    if (key === 'monthlyBudget') settings.setMonthlyBudget(value);
    if (key === 'annualBudget') settings.setAnnualBudget(value);
  };

  // Apply dark mode class to body
  if (isDarkMode) {
    document.body.classList.add('dark-mode');
  } else {
    document.body.classList.remove('dark-mode');
  }

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>💰 {settings.userName ? `${settings.userName}'s` : 'My'} Expense Tracker</h1>
          <p className="app-subtitle">Track your spending, offline-ready</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn-secondary" onClick={() => setIsDarkMode(!isDarkMode)}>
            {isDarkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
          {expenses.length > 0 && (
            <button className="btn-danger" onClick={() => window.confirm('Delete ALL?') && setExpenses([])}>
              Clear All
            </button>
          )}
        </div>
      </header>

      <Summary 
        expenses={expenses} 
        currency={settings.currency} 
        monthlyBudget={settings.monthlyBudget} 
        annualBudget={settings.annualBudget}
      />

      <div className="main-grid">
        <div className="left-column">
          <ExpenseForm 
            onAddExpense={handleAddExpense} 
            onUpdateExpense={handleUpdateExpense}
            onCancelEdit={() => setEditingExpense(null)}
            categories={settings.customCategories}
            currency={settings.currency}
            expenseToEdit={editingExpense}
          />
          <SettingsPanel 
            settings={settings} 
            onUpdateSettings={handleUpdateSetting} 
            onAddCategory={handleAddCategory} 
          />
        </div>
        <div className="right-column">
          <CategoryChart expenses={expenses} currency={settings.currency} />
          <ExpenseList 
            expenses={expenses} 
            onDelete={handleDeleteExpense} 
            onEdit={setEditingExpense}
            currency={settings.currency}
          />
        </div>
      </div>

      <footer className="app-footer">
        <p>Data stored locally on your device · Works offline</p>
      </footer>
    </div>
  );
}