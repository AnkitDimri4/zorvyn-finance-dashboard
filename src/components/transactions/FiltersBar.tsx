import React, { useMemo } from 'react';
import { useFinance } from '../../context/FinanceContext';

export const FiltersBar = () => {
  const { transactions, filters, setFilters } = useFinance();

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

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-800 bg-slate-900/60 p-3 text-xs md:flex-row md:items-center md:justify-between">
      <div className="flex flex-wrap gap-2">
        <select
          value={filters.type}
          onChange={(e) =>
            updateFilter('type', e.target.value as 'all' | 'income' | 'expense')
          }
          className="rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-slate-100"
        >
          <option value="all">All types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          value={filters.category}
          onChange={(e) => updateFilter('category', e.target.value)}
          className="rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-slate-100"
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
          className="w-full max-w-xs rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-slate-100 placeholder:text-slate-500"
        />
        <button
          type="button"
          onClick={() =>
            setFilters(() => ({ type: 'all', category: 'all', search: '' }))
          }
          className="rounded-md border border-slate-700 px-2 py-1 text-slate-300 hover:bg-slate-800"
        >
          Reset
        </button>
      </div>
    </div>
  );
};