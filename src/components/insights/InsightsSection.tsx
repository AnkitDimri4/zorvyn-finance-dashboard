import React, { useMemo } from 'react';
import { useFinance } from '../../context/FinanceContext';
import {
  findHighestSpendingCategory,
  getMonthlyComparison,
} from '../../utils/aggregate';
import { motion } from 'framer-motion';

const formatCurrency = (value: number) =>
  value.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  });

export const InsightsSection = () => {
  const { filteredTransactions, theme } = useFinance();

  const highestCategory = useMemo(
    () => findHighestSpendingCategory(filteredTransactions),
    [filteredTransactions],
  );

  const monthlyComparison = useMemo(
    () => getMonthlyComparison(filteredTransactions),
    [filteredTransactions],
  );

  const headingClass =
    theme === 'dark'
      ? 'text-base font-gerbil text-slate-100'
      : 'text-base font-gerbil text-slate-900';

  const cardBaseClass =
    theme === 'dark'
      ? 'rounded-xl border border-slate-800 bg-slate-900/60 p-4'
      : 'rounded-xl border border-slate-200 bg-white p-4 shadow-sm';

  const cardTitleClass =
    theme === 'dark'
      ? 'mb-2 text-sm font-medium text-slate-200'
      : 'mb-2 text-sm font-medium text-slate-900';

  const bodyTextClass =
    theme === 'dark' ? 'text-slate-300' : 'text-slate-700';

  const secondaryTextClass =
    theme === 'dark' ? 'text-slate-400' : 'text-slate-500';

  return (
    <section className="space-y-3">
      <h2 className={headingClass}>Insights</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {/* Highest spending category */}
        <motion.div
          className={cardBaseClass}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          whileHover={{ y: -4, scale: 1.01 }}
        >
          <h3 className={cardTitleClass}>Highest spending category</h3>
          {highestCategory ? (
            <div className="space-y-1 text-sm">
              <p className={bodyTextClass}>
                You spent the most on{' '}
                <span
                  className={
                    theme === 'dark'
                      ? 'font-semibold text-rose-400'
                      : 'font-semibold text-rose-600'
                  }
                >
                  {highestCategory.category}
                </span>{' '}
                in the selected period.
              </p>
              <p className={secondaryTextClass}>
                Total: {formatCurrency(highestCategory.amount)}
              </p>
            </div>
          ) : (
            <p className="text-sm text-slate-500">
              Not enough expense data to calculate this insight.
            </p>
          )}
        </motion.div>

        {/* Monthly comparison */}
        <motion.div
          className={cardBaseClass}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut', delay: 0.05 }}
          whileHover={{ y: -4, scale: 1.01 }}
        >
          <h3 className={cardTitleClass}>Monthly expense comparison</h3>
          {monthlyComparison ? (
            <div className="space-y-1 text-sm">
              <p className={bodyTextClass}>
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
              <p className={secondaryTextClass}>
                Previous month:{' '}
                {formatCurrency(monthlyComparison.previousExpenses)}
              </p>
              <p className={secondaryTextClass}>
                Current month:{' '}
                {formatCurrency(monthlyComparison.currentExpenses)}
              </p>
              {monthlyComparison.percentChange !== null && (
                <p
                  className={
                    monthlyComparison.direction === 'up'
                      ? theme === 'dark'
                        ? 'text-rose-400'
                        : 'text-rose-600'
                      : monthlyComparison.direction === 'down'
                      ? theme === 'dark'
                        ? 'text-emerald-400'
                        : 'text-emerald-600'
                      : secondaryTextClass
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
        </motion.div>
      </div>
    </section>
  );
};