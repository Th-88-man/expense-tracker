import { formatCurrency, formatDate } from '../utils/formatters';

export default function ExpenseItem({ expense, onDelete, onEdit, currency }) {
  return (
    <li className="expense-item">
      <div className="expense-info">
        <span className={`category-dot category-${expense.category.toLowerCase().replace(/\s+/g, '-')}`} />
        <div>
          <p className="expense-title">{expense.title}</p>
          <p className="expense-meta">{expense.category} · {formatDate(expense.date)}</p>
        </div>
      </div>
      <div className="expense-actions">
        <span className="expense-amount">{formatCurrency(expense.amount, currency)}</span>
        <button className="btn-edit" onClick={() => onEdit(expense)}>✏️</button>
        <button className="btn-delete" onClick={() => onDelete(expense.id)}>×</button>
      </div>
    </li>
  );
}``