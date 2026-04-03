import { Transaction } from '../types';

export const groupByMonth = (transactions: Transaction[]) => {
  const map = new Map<
    string,
    { month: string; income: number; expenses: number; balance: number }
  >();

  // Sort by date asc to accumulate balance
  const sorted = [...transactions].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  );

  let runningBalance = 0;

  for (const tx of sorted) {
    const date = new Date(tx.date);
    const key = `${date.getFullYear()}-${date.getMonth() + 1}`;
    const label = date.toLocaleDateString('en-IN', {
      month: 'short',
      year: 'numeric',
    });

    if (!map.has(key)) {
      map.set(key, { month: label, income: 0, expenses: 0, balance: 0 });
    }
    const entry = map.get(key)!;

    if (tx.type === 'income') {
      entry.income += tx.amount;
      runningBalance += tx.amount;
    } else {
      entry.expenses += tx.amount;
      runningBalance -= tx.amount;
    }

    entry.balance = runningBalance;
  }

  return Array.from(map.values());
};


export const groupExpensesByCategory = (transactions: Transaction[]) => {
  const map = new Map<string, number>();

  for (const tx of transactions) {
    if (tx.type !== 'expense') continue;
    map.set(tx.category, (map.get(tx.category) ?? 0) + tx.amount);
  }

  return Array.from(map.entries()).map(([category, amount]) => ({
    category,
    amount,
  }));
};


export const findHighestSpendingCategory = (transactions: Transaction[]) => {
  const expensesByCategory = new Map<string, number>();

  for (const tx of transactions) {
    if (tx.type !== 'expense') continue;
    expensesByCategory.set(
      tx.category,
      (expensesByCategory.get(tx.category) ?? 0) + tx.amount,
    );
  }

  let highestCategory: string | null = null;
  let highestAmount = 0;

  for (const [category, amount] of expensesByCategory.entries()) {
    if (amount > highestAmount) {
      highestAmount = amount;
      highestCategory = category;
    }
  }

  if (!highestCategory) return null;

  return {
    category: highestCategory,
    amount: highestAmount,
  };
};

export const getMonthlyComparison = (transactions: Transaction[]) => {
  // Compare last month vs previous month total expenses
  const byMonth = new Map<string, { label: string; expenses: number }>();

  for (const tx of transactions) {
    if (tx.type !== 'expense') continue;
    const d = new Date(tx.date);
    const key = `${d.getFullYear()}-${d.getMonth() + 1}`;
    const label = d.toLocaleDateString('en-IN', {
      month: 'short',
      year: 'numeric',
    });

    if (!byMonth.has(key)) {
      byMonth.set(key, { label, expenses: 0 });
    }
    byMonth.get(key)!.expenses += tx.amount;
  }

  const months = Array.from(byMonth.entries())
    .sort(([aKey], [bKey]) => (aKey < bKey ? -1 : 1))
    .map(([, value]) => value);

  if (months.length < 2) return null;

  const last = months[months.length - 1];
  const prev = months[months.length - 2];

  const diff = last.expenses - prev.expenses;
  const percent =
    prev.expenses === 0 ? null : (diff / prev.expenses) * 100;

  return {
    currentLabel: last.label,
    previousLabel: prev.label,
    currentExpenses: last.expenses,
    previousExpenses: prev.expenses,
    absoluteChange: diff,
    percentChange: percent,
    direction: diff > 0 ? 'up' : diff < 0 ? 'down' : 'flat',
  };
};