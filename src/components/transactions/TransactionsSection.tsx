import React from 'react';
import { FiltersBar } from './FiltersBar';
import { TransactionsTable } from './TransactionsTable';
import { useFinance } from '../../context/FinanceContext';

export const TransactionsSection = () => {
  const { role } = useFinance();

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold">Transactions</h2>
        {role === 'admin' && (
          <button
            type="button"
            className="rounded-md bg-emerald-500 px-3 py-1 text-xs font-medium text-slate-950 hover:bg-emerald-400"
          >
            + Add transaction
          </button>
        )}
      </div>
      <FiltersBar />
      <TransactionsTable />
    </section>
  );
};