import { useLocalStorage } from './useLocalStorage';

export function useSettings() {
  const [userName, setUserName] = useLocalStorage('app-userName', '');
  const [currency, setCurrency] = useLocalStorage('app-currency', 'USD');
  const [monthlyBudget, setMonthlyBudget] = useLocalStorage('app-monthlyBudget', 0);
  const [annualBudget, setAnnualBudget] = useLocalStorage('app-annualBudget', 0);
  const [customCategories, setCustomCategories] = useLocalStorage('app-categories', ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Health']);

  return {
    userName, setUserName,
    currency, setCurrency,
    monthlyBudget, setMonthlyBudget,
    annualBudget, setAnnualBudget,
    customCategories, setCustomCategories
  };
}