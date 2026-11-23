import { useState, useMemo } from 'react';
import ExpenseItem from './ExpenseItem';

export default function ExpenseList({ expenses, onDelete, onEdit, currency }) {
  const [filterCategory, setFilterCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date-desc');

  const categories = useMemo(() => ['All', ...new Set(expenses.map((e) => e.category))], [expenses]);

  const filteredExpenses = useMemo(() => {
    let result = [...expenses];
    if (filterCategory !== 'All') result = result.filter((e) => e.category === filterCategory);
    if (searchTerm.trim()) result = result.filter((e) => e.title.toLowerCase().includes(searchTerm.toLowerCase()));
    
    result.sort((a, b) => {
      if (sortBy === 'date-desc') return new Date(b.date) - new Date(a.date);
      if (sortBy === 'date-asc') return new Date(a.date) - new Date(b.date);
      if (sortBy === 'amount-desc') return b.amount - a.amount;
      if (sortBy === 'amount-asc') return a.amount - b.amount;
      return 0;
    });
    return result;
  }, [expenses, filterCategory, searchTerm, sortBy]);

  return (
    <div className="expense-list-container">
      <div className="list-controls">
        <input type="text" placeholder="🔍 Search..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="search-input" />
        <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
          {categories.map((cat) => <option key={cat} value={cat}>{cat === 'All' ? 'All Categories' : cat}</option>)}
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="date-desc">Newest</option>
          <option value="date-asc">Oldest</option>
          <option value="amount-desc">Highest</option>
          <option value="amount-asc">Lowest</option>
        </select>
      </div>

      {filteredExpenses.length === 0 ? (
        <div className="empty-state"><p>No expenses found.</p></div>
      ) : (
        <ul className="expense-list">
          {filteredExpenses.map((expense) => (
            <ExpenseItem key={expense.id} expense={expense} onDelete={onDelete} onEdit={onEdit} currency={currency} />
          ))}
        </ul>
      )}
    </div>
  );
}