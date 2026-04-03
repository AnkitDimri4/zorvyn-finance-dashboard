import React, { useMemo } from 'react';
import { useFinance } from '../../context/FinanceContext';
import {
  findHighestSpendingCategory,
  getMonthlyComparison,
} from '../../utils/aggregate';

const formatCurrency = (value: number) =>
  value.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  });

export const InsightsSection = () => {
  const { filteredTransactions } = useFinance();

  const highestCategory = useMemo(
    () => findHighestSpendingCategory(filteredTransactions),
    [filteredTransactions],
  );

  const monthlyComparison = useMemo(
    () => getMonthlyComparison(filteredTransactions),
    [filteredTransactions],
  );

  return (
    <section className="space-y-3">
      <h2 className="text-base font-semibold">Insights</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {/* Highest spending category */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <h3 className="mb-2 text-sm font-medium text-slate-200">
            Highest spending category
          </h3>
          {highestCategory ? (
            <div className="space-y-1 text-sm">
              <p className="text-slate-300">
                You spent the most on{' '}
                <span className="font-semibold text-rose-400">
                  {highestCategory.category}
                </span>{' '}
                in the selected period.
              </p>
              <p className="text-slate-400">
                Total: {formatCurrency(highestCategory.amount)}
              </p>
            </div>
          ) : (
            <p className="text-sm text-slate-500">
              Not enough expense data to calculate this insight.
            </p>
          )}
        </div>

        {/* Monthly comparison */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <h3 className="mb-2 text-sm font-medium text-slate-200">
            Monthly expense comparison
          </h3>
          {monthlyComparison ? (
            <div className="space-y-1 text-sm">
              <p className="text-slate-300">
                Comparing{' '}
                <span className="font-semibold">
                  {monthlyComparison.previousLabel}
                </span>{' '}
                to{' '}
                <span className="font-semibold">
                  {monthlyComparison.currentLabel}
                </span>
                .
              </p>
              <p className="text-slate-400">
                Previous month: {formatCurrency(monthlyComparison.previousExpenses)}
              </p>
              <p className="text-slate-400">
                Current month: {formatCurrency(monthlyComparison.currentExpenses)}
              </p>
              {monthlyComparison.percentChange !== null && (
                <p
                  className={
                    monthlyComparison.direction === 'up'
                      ? 'text-rose-400'
                      : monthlyComparison.direction === 'down'
                      ? 'text-emerald-400'
                      : 'text-slate-400'
                  }
                >
                  {monthlyComparison.direction === 'up'
                    ? 'Expenses increased by '
                    : monthlyComparison.direction === 'down'
                    ? 'Expenses decreased by '
                    : 'No significant change ('}
                  {monthlyComparison.percentChange.toFixed(1)}%
                  {monthlyComparison.direction === 'flat' ? ')' : ''}
                </p>
              )}
            </div>
          ) : (
            <p className="text-sm text-slate-500">
              Need at least two months of expense data to compare.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};