import React, { useMemo } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { motion } from 'framer-motion';

export const FiltersBar = () => {
  const { transactions, filters, setFilters, theme } = useFinance();

  const categories = useMemo(() => {
    const set = new Set<string>();
    transactions.forEach((t) => set.add(t.category));
    return Array.from(set).sort();
  }, [transactions]);

  const updateFilter = <K extends keyof typeof filters>(
    key: K,
    value: (typeof filters)[K],
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const wrapperBase =
    'flex flex-col gap-3 rounded-xl p-3 text-xs md:flex-row md:items-center md:justify-between';

  const wrapperClass =
    theme === 'dark'
      ? `${wrapperBase} border border-slate-800 bg-slate-900/60`
      : `${wrapperBase} border border-slate-200 bg-white shadow-sm`;

  const selectClass =
    theme === 'dark'
      ? 'rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-slate-100'
      : 'rounded-md border border-slate-300 bg-white px-2 py-1 text-slate-900';

  const searchClass =
    theme === 'dark'
      ? 'w-full max-w-xs rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-slate-100 placeholder:text-slate-500'
      : 'w-full max-w-xs rounded-md border border-slate-300 bg-white px-2 py-1 text-slate-900 placeholder:text-slate-500';

  const resetBtnClass =
    theme === 'dark'
      ? 'rounded-md border border-slate-700 px-2 py-1 text-slate-300 hover:bg-slate-800 transition-colors'
      : 'rounded-md border border-slate-300 px-2 py-1 text-slate-600 hover:bg-slate-100 transition-colors';

  return (
    <motion.div
      className={wrapperClass}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      whileHover={{ y: -2 }}
    >
      <div className="flex flex-wrap gap-2">
        <select
          value={filters.type}
          onChange={(e) =>
            updateFilter('type', e.target.value as 'all' | 'income' | 'expense')
          }
          className={selectClass}
        >
          <option value="all">All types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          value={filters.category}
          onChange={(e) => updateFilter('category', e.target.value)}
          className={selectClass}
        >
          <option value="all">All categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-1 items-center justify-end gap-2">
        <input
          value={filters.search}
          onChange={(e) => updateFilter('search', e.target.value)}
          placeholder="Search description or category..."
          className={searchClass}
        />
        <button
          type="button"
          onClick={() =>
            setFilters(() => ({ type: 'all', category: 'all', search: '' }))
          }
          className={resetBtnClass}
        >
          Reset
        </button>
      </div>
    </motion.div>
  );
};