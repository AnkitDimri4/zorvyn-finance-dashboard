import React, { useEffect, useState } from "react";
import { useFinance } from "../../context/FinanceContext";
import type { Transaction, TransactionCategory } from "../../types";

type EditTransactionModalProps = {
  open: boolean;
  transaction: Transaction | null;
  onClose: () => void;
};

type EditFormState = {
  description: string;
  category: TransactionCategory | "";
  type: Transaction["type"];
  amount: number;
  date: string;
};

export const EditTransactionModal = ({
  open,
  transaction,
  onClose,
}: EditTransactionModalProps) => {
  const { theme, updateTransaction } = useFinance();

  const [form, setForm] = useState<EditFormState>({
    description: "",
    category: "",
    type: "expense",
    amount: 0,
    date: "",
  });

  useEffect(() => {
    if (transaction) {
      setForm({
        description: transaction.description || "",
        category: transaction.category,
        type: transaction.type,
        amount: transaction.amount,
        date: transaction.date
          ? new Date(transaction.date).toISOString().slice(0, 10)
          : "",
      });
    }
  }, [transaction]);

  if (!open || !transaction) return null;

  const overlayClass =
    "fixed inset-0 z-40 flex items-center justify-center bg-black/60 px-4";

  const modalClass =
    theme === "dark"
      ? "w-full max-w-md rounded-xl border border-slate-800 bg-slate-950 p-4 text-slate-100 shadow-xl"
      : "w-full max-w-md rounded-xl border border-slate-200 bg-white p-4 text-slate-900 shadow-xl";

  const labelClass = "mb-1 block text-xs font-medium";
  const inputClass =
    theme === "dark"
      ? "w-full rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-100"
      : "w-full rounded-md border border-slate-300 bg-white px-2 py-1 text-xs text-slate-900";

  const cancelBtnClass =
    theme === "dark"
      ? "rounded-md border border-slate-700 px-3 py-1 text-xs text-slate-300 hover:bg-slate-800"
      : "rounded-md border border-slate-300 px-3 py-1 text-xs text-slate-700 hover:bg-slate-100";

  const saveBtnClass =
    "rounded-md bg-emerald-500 px-3 py-1 text-xs font-medium text-slate-950 hover:bg-emerald-400";

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        name === "amount"
          ? Number(value)
          : name === "category"
          ? (value as TransactionCategory | "")
          : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.amount || form.amount <= 0 || !form.date || !form.category) {
      return;
    }

    updateTransaction(transaction.id, {
      description: form.description.trim() || undefined,
      category: form.category as TransactionCategory,
      type: form.type,
      amount: form.amount,
      date: new Date(form.date).toISOString(),
    });

    onClose();
  };

  return (
    <div className={overlayClass} onClick={onClose}>
      <div className={modalClass} onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold">Edit transaction</h3>
          <button
            type="button"
            onClick={onClose}
            className={
              theme === "dark"
                ? "text-xs text-slate-400 hover:text-slate-200"
                : "text-xs text-slate-500 hover:text-slate-800"
            }
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 text-xs">
          <div>
            <label className={labelClass}>Description</label>
            <input
              name="description"
              value={form.description}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Category</label>
            <input
              name="category"
              value={form.category}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div className="flex gap-2">
            <div className="flex-1">
              <label className={labelClass}>Type</label>
              <select
                name="type"
                value={form.type}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>
            <div className="flex-1">
              <label className={labelClass}>Amount</label>
              <input
                name="amount"
                type="number"
                value={form.amount}
                onChange={handleChange}
                className={inputClass}
                min={0}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Date</label>
            <input
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
              className={inputClass}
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
            <button type="submit" className={saveBtnClass}>
              Save changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};