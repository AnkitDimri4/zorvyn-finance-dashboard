import React, { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { TransactionType, TransactionCategory } from '../../types';
import { motion, AnimatePresence } from 'framer-motion';

const categories: TransactionCategory[] = [
  'Salary',
  'Freelance',
  'Rent',
  'Food',
  'Shopping',
  'Investments',
  'Utilities',
  'Travel',
  'Entertainment',
];

export const AddTransactionModal = ({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) => {
  const { addTransaction, theme } = useFinance();
  const [type, setType] = useState<TransactionType>('expense');
  const [category, setCategory] = useState<TransactionCategory>('Food');
  const [date, setDate] = useState<string>(
    new Date().toISOString().slice(0, 10),
  );
  const [amount, setAmount] = useState<string>('');
  const [description, setDescription] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = Number(amount);
    if (!parsedAmount || parsedAmount <= 0) return;

    addTransaction({
      id: `tx-${Date.now()}`,
      date,
      amount: parsedAmount,
      category,
      type,
      description: description.trim() || undefined,
    });

    onClose();
    setAmount('');
    setDescription('');
  };

  const containerClass =
    theme === 'dark'
      ? 'w-full max-w-md rounded-xl border border-slate-800 bg-slate-950 p-4 shadow-xl'
      : 'w-full max-w-md rounded-xl border border-slate-200 bg-white p-4 shadow-xl';

  const headingClass =
    theme === 'dark'
      ? 'text-sm font-semibold text-slate-100'
      : 'text-sm font-semibold text-slate-900';

  const labelClass =
    theme === 'dark'
      ? 'mb-1 block text-slate-400'
      : 'mb-1 block text-slate-600';

  const inputClass =
    theme === 'dark'
      ? 'w-full rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-slate-100'
      : 'w-full rounded-md border border-slate-300 bg-white px-2 py-1 text-slate-900';

  const cancelBtnClass =
    theme === 'dark'
      ? 'rounded-md border border-slate-700 px-3 py-1 text-slate-300 hover:bg-slate-800'
      : 'rounded-md border border-slate-300 px-3 py-1 text-slate-700 hover:bg-slate-100';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className={containerClass}
            initial={{ opacity: 0, scale: 0.9, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className={headingClass}>Add transaction</h3>
              <button
                type="button"
                onClick={onClose}
                className={
                  theme === 'dark'
                    ? 'text-xs text-slate-400 hover:text-slate-200'
                    : 'text-xs text-slate-500 hover:text-slate-800'
                }
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div className="flex gap-2">
                <div className="flex-1">
                  <label className={labelClass}>Type</label>
                  <select
                    value={type}
                    onChange={(e) =>
                      setType(e.target.value as TransactionType)
                    }
                    className={inputClass}
                  >
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                  </select>
                </div>
                <div className="flex-1">
                  <label className={labelClass}>Category</label>
                  <select
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as TransactionCategory)
                    }
                    className={inputClass}
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex gap-2">
                <div className="flex-1">
                  <label className={labelClass}>Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div className="flex-1">
                  <label className={labelClass}>Amount</label>
                  <input
                    type="number"
                    min={0}
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className={inputClass}
                    placeholder="e.g. 2500"
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Description</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className={inputClass}
                  placeholder="Optional description"
                />
              </div>

              <div className="mt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className={cancelBtnClass}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-emerald-500 px-3 py-1 font-medium text-slate-950 hover:bg-emerald-400"
                >
                  Save
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};