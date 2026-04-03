import React from 'react';
import { useFinance } from '../../context/FinanceContext';

const formatCurrency = (value: number) =>
  value.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  });

export const SummaryCards = () => {
  const { totals } = useFinance();

  const items = [
    {
      label: 'Total Balance',
      value: totals.balance,
      accent: 'from-emerald-500/20 to-emerald-500/5',
      textColor: 'text-emerald-400',
    },
    {
      label: 'Total Income',
      value: totals.income,
      accent: 'from-sky-500/20 to-sky-500/5',
      textColor: 'text-sky-400',
    },
    {
      label: 'Total Expenses',
      value: totals.expenses,
      accent: 'from-rose-500/20 to-rose-500/5',
      textColor: 'text-rose-400',
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.label}
          className={`relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900/60 p-4`}
        >
          <div
            className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${item.accent} opacity-60`}
          />
          <div className="relative flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
              {item.label}
            </span>
            <span className={`text-xl font-semibold ${item.textColor}`}>
              {formatCurrency(item.value)}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};