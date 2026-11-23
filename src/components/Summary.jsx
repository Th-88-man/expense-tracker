import { useMemo } from 'react';
import { formatCurrency, getMonthName, getYear } from '../utils/formatters';

export default function Summary({ expenses, currency, monthlyBudget, annualBudget }) {
  const stats = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    let monthlyTotal = 0;
    let annualTotal = 0;

    expenses.forEach((e) => {
      const d = new Date(e.date);
      if (d.getFullYear() === currentYear) {
        annualTotal += e.amount;
        if (d.getMonth() === currentMonth) monthlyTotal += e.amount;
      }
    });

    return { monthlyTotal, annualTotal, monthName: getMonthName(currentMonth), year: getYear() };
  }, [expenses]);

  return (
    <div className="summary-grid">
      <div className={`summary-card ${monthlyBudget > 0 && stats.monthlyTotal > monthlyBudget ? 'over-budget' : 'highlight'}`}>
        <span className="summary-label">This Month ({stats.monthName})</span>
        <span className="summary-value">{formatCurrency(stats.monthlyTotal, currency)}</span>
        {monthlyBudget > 0 && <span className="budget-text">Budget: {formatCurrency(monthlyBudget, currency)}</span>}
      </div>
      <div className={`summary-card ${annualBudget > 0 && stats.annualTotal > annualBudget ? 'over-budget' : ''}`}>
        <span className="summary-label">This Year ({stats.year})</span>
        <span className="summary-value">{formatCurrency(stats.annualTotal, currency)}</span>
        {annualBudget > 0 && <span className="budget-text">Budget: {formatCurrency(annualBudget, currency)}</span>}
      </div>
    </div>
  );
}