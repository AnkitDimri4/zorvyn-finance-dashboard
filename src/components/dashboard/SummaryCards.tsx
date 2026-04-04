import React from 'react';
import { useFinance } from '../../context/FinanceContext';
import { motion } from 'framer-motion';

const formatCurrency = (value: number) =>
  value.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  });

export const SummaryCards = () => {
  const { totals, theme, loading } = useFinance();

  if (loading) {
    const skeletonClass =
      theme === 'dark'
        ? 'animate-pulse rounded-xl border border-slate-800 bg-slate-900/60 h-24'
        : 'animate-pulse rounded-xl border border-slate-200 bg-white h-24 shadow-sm';

    return (
      <div className="grid gap-4 md:grid-cols-3">
        <div className={skeletonClass} />
        <div className={skeletonClass} />
        <div className={skeletonClass} />
      </div>
    );
  }

  const baseCardClass =
    theme === 'dark'
      ? 'relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900/60 p-4'
      : 'relative overflow-hidden rounded-xl border border-slate-200 bg-white p-4 shadow-sm';

  const labelClass =
    theme === 'dark'
      ? 'text-xs font-medium uppercase tracking-wide text-slate-400'
      : 'text-xs font-medium uppercase tracking-wide text-slate-500';

  const items = [
    {
      label: 'Total Balance',
      value: totals.balance,
      accent:
        theme === 'dark'
          ? 'from-emerald-500/20 to-emerald-500/5'
          : 'from-emerald-500/10 to-emerald-500/0',
      textColor:
        theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600',
    },
    {
      label: 'Total Income',
      value: totals.income,
      accent:
        theme === 'dark'
          ? 'from-sky-500/20 to-sky-500/5'
          : 'from-sky-500/10 to-sky-500/0',
      textColor: theme === 'dark' ? 'text-sky-400' : 'text-sky-600',
    },
    {
      label: 'Total Expenses',
      value: totals.expenses,
      accent:
        theme === 'dark'
          ? 'from-rose-500/20 to-rose-500/5'
          : 'from-rose-500/10 to-rose-500/0',
      textColor: theme === 'dark' ? 'text-rose-400' : 'text-rose-600',
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map((item) => (
        <motion.div
          key={item.label}
          className={baseCardClass}
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        >
          <div
            className={`pointer-events-none absolute inset-0 bg-linear-to-br ${item.accent} opacity-60`}
          />
          <div className="relative flex flex-col gap-2">
            <span className={labelClass}>{item.label}</span>
            <span className={`text-xl font-semibold ${item.textColor}`}>
              {formatCurrency(item.value)}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
};