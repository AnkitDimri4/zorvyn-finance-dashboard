import React from 'react';
import { useFinance } from '../../context/FinanceContext';

const formatCurrency = (value: number) =>
  value.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  });

export const TransactionsTable = () => {
  const { filteredTransactions, sortBy, sortOrder, setSort, role } =
    useFinance();

  if (!filteredTransactions.length) {
    return (
      <div className="flex h-40 items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-900/40 text-sm text-slate-500">
        No transactions match the current filters.
      </div>
    );
  }

  const renderSortIndicator = (field: 'date' | 'amount') => {
    if (sortBy !== field) return null;
    return sortOrder === 'asc' ? '↑' : '↓';
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/60">
      <div className="max-h-[420px] overflow-auto">
        <table className="min-w-full text-xs md:text-sm">
          <thead className="bg-slate-900/80 text-slate-400">
            <tr>
              <th
                className="cursor-pointer px-3 py-2 text-left"
                onClick={() => setSort('date')}
              >
                Date {renderSortIndicator('date')}
              </th>
              <th className="px-3 py-2 text-left">Description</th>
              <th className="px-3 py-2 text-left">Category</th>
              <th className="px-3 py-2 text-left">Type</th>
              <th
                className="cursor-pointer px-3 py-2 text-right"
                onClick={() => setSort('amount')}
              >
                Amount {renderSortIndicator('amount')}
              </th>
              {role === 'admin' && (
                <th className="px-3 py-2 text-right">Actions</th>
              )}
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((tx) => (
              <tr
                key={tx.id}
                className="border-t border-slate-800/80 odd:bg-slate-900/40"
              >
                <td className="whitespace-nowrap px-3 py-2 text-slate-300">
                  {new Date(tx.date).toLocaleDateString('en-IN', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  })}
                </td>
                <td className="max-w-[220px] px-3 py-2 text-slate-200">
                  {tx.description ?? '-'}
                </td>
                <td className="px-3 py-2 text-slate-300">{tx.category}</td>
                <td
                  className={`px-3 py-2 font-medium ${
                    tx.type === 'income'
                      ? 'text-emerald-400'
                      : 'text-rose-400'
                  }`}
                >
                  {tx.type === 'income' ? 'Income' : 'Expense'}
                </td>
                <td className="px-3 py-2 text-right font-semibold text-slate-100">
                  {formatCurrency(tx.amount)}
                </td>
                {role === 'admin' && (
                  <td className="px-3 py-2 text-right text-xs text-slate-400">
                    {/* can add edit/delete later */}
                    <button className="rounded border border-slate-700 px-2 py-1 hover:bg-slate-800">
                      Edit
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};