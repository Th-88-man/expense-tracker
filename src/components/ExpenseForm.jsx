import { useState } from 'react';

export default function ExpenseForm({ onAddExpense, categories, currency, expenseToEdit, onUpdateExpense, onCancelEdit }) {
  const [title, setTitle] = useState(expenseToEdit ? expenseToEdit.title : '');
  const [amount, setAmount] = useState(expenseToEdit ? expenseToEdit.amount : '');
  const [category, setCategory] = useState(expenseToEdit ? expenseToEdit.category : categories[0]);
  const [date, setDate] = useState(expenseToEdit ? expenseToEdit.date : new Date().toISOString().split('T')[0]);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const parsedAmount = parseFloat(amount);

    if (!title.trim()) return setError('Please enter a description.');
    if (isNaN(parsedAmount) || parsedAmount <= 0) return setError('Please enter a valid amount greater than 0.');
    if (!date) return setError('Please select a date.');

    const expenseData = {
      id: expenseToEdit ? expenseToEdit.id : crypto.randomUUID(),
      title: title.trim(),
      amount: parsedAmount,
      category,
      date,
    };

    if (expenseToEdit) {
      onUpdateExpense(expenseData);
    } else {
      onAddExpense(expenseData);
    }

    if (!expenseToEdit) {
      setTitle('');
      setAmount('');
      setCategory(categories[0]);
      setDate(new Date().toISOString().split('T')[0]);
    }
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <h2>{expenseToEdit ? 'Edit Expense' : 'Add Expense'}</h2>
      {error && <p className="error-message">{error}</p>}

      <div className="form-group">
        <label>Description</label>
        <input type="text" placeholder="e.g., Lunch" value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Amount ({currency})</label>
          <input type="number" step="0.01" min="0" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </div>

        <div className="form-group">
          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label>Date</label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </div>

      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button type="submit" className="btn-primary">
          {expenseToEdit ? 'Save Changes' : '+ Add Expense'}
        </button>
        {expenseToEdit && (
          <button type="button" className="btn-danger" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
} 