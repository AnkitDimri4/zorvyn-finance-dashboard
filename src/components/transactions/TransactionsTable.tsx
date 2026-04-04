import React from "react";
import { useFinance } from "../../context/FinanceContext";
import { motion } from "framer-motion";
import type { Transaction } from "../../types";

const formatCurrency = (value: number) =>
  value.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

const tableVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.03 },
  },
};

const rowVariants = {
  hidden: { opacity: 0, y: 6 },
  visible: { opacity: 1, y: 0 },
};

type TransactionsTableProps = {
  onEdit?: (tx: Transaction) => void;
};

export const TransactionsTable = ({ onEdit }: TransactionsTableProps) => {
  const { filteredTransactions, sortBy, sortOrder, setSort, role, theme } =
    useFinance();

  if (!filteredTransactions.length) {
    const emptyClass =
      theme === "dark"
        ? "flex h-40 items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-900/40 text-sm text-slate-500"
        : "flex h-40 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-sm text-slate-500";

    return (
      <div className={emptyClass}>
        No transactions match the current filters.
      </div>
    );
  }

  const containerClass =
    theme === "dark"
      ? "overflow-hidden rounded-xl border border-slate-800 bg-slate-900/60"
      : "overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm";

  const headerClass =
    theme === "dark"
      ? "bg-slate-900/80 text-slate-400"
      : "bg-slate-100 text-slate-600";

  const rowBorderClass =
    theme === "dark"
      ? "border-t border-slate-800/80 odd:bg-slate-900/40 hover:bg-slate-800/60"
      : "border-t border-slate-200 odd:bg-slate-50 hover:bg-slate-100";

  const dateTextClass =
    theme === "dark"
      ? "whitespace-nowrap px-3 py-2 text-slate-300"
      : "whitespace-nowrap px-3 py-2 text-slate-700";

  const descTextClass =
    theme === "dark"
      ? "max-w-[220px] px-3 py-2 text-slate-200"
      : "max-w-[220px] px-3 py-2 text-slate-800";

  const categoryTextClass =
    theme === "dark"
      ? "px-3 py-2 text-slate-300"
      : "px-3 py-2 text-slate-700";

  const amountTextClass =
    theme === "dark"
      ? "px-3 py-2 text-right font-semibold text-slate-100"
      : "px-3 py-2 text-right font-semibold text-slate-800";

  const editBtnClass =
    theme === "dark"
      ? "rounded border border-slate-700 px-2 py-1 text-slate-300 hover:bg-slate-800"
      : "rounded border border-slate-300 px-2 py-1 text-slate-700 hover:bg-slate-100";

  const scrollClass =
    theme === "dark"
      ? "scrollbar-thin [&::-webkit-scrollbar-thumb]:bg-slate-600"
      : "scrollbar-thin [&::-webkit-scrollbar-thumb]:bg-slate-400";

  const renderSortIndicator = (field: "date" | "amount") => {
    if (sortBy !== field) return null;
    return sortOrder === "asc" ? "↑" : "↓";
  };

  return (
    <div className={containerClass}>
      <div className={`max-h-105 overflow-auto ${scrollClass}`}>
        <table className="min-w-full text-xs md:text-sm">
          <thead className={headerClass}>
            <tr>
              <th
                className="cursor-pointer px-3 py-2 text-left"
                onClick={() => setSort("date")}
              >
                Date {renderSortIndicator("date")}
              </th>
              <th className="px-3 py-2 text-left">Description</th>
              <th className="px-3 py-2 text-left">Category</th>
              <th className="px-3 py-2 text-left">Type</th>
              <th
                className="cursor-pointer px-3 py-2 text-right"
                onClick={() => setSort("amount")}
              >
                Amount {renderSortIndicator("amount")}
              </th>
              {role === "admin" && (
                <th className="px-3 py-2 text-right">Actions</th>
              )}
            </tr>
          </thead>
          <motion.tbody
            variants={tableVariants}
            initial="hidden"
            animate="visible"
          >
            {filteredTransactions.map((tx) => (
              <motion.tr
                key={tx.id}
                className={rowBorderClass}
                variants={rowVariants}
              >
                <td className={dateTextClass}>
                  {new Date(tx.date).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </td>
                <td className={descTextClass}>{tx.description ?? "-"}</td>
                <td className={categoryTextClass}>{tx.category}</td>
                <td
                  className={`px-3 py-2 font-medium ${
                    tx.type === "income"
                      ? "text-emerald-500"
                      : "text-rose-500"
                  }`}
                >
                  {tx.type === "income" ? "Income" : "Expense"}
                </td>
                <td className={amountTextClass}>
                  {formatCurrency(tx.amount)}
                </td>
                {role === "admin" && (
                  <td className="px-3 py-2 text-right text-xs">
                    <button
                      className={editBtnClass}
                      type="button"
                      onClick={() => onEdit?.(tx)}
                    >
                      Edit
                    </button>
                  </td>
                )}
              </motion.tr>
            ))}
          </motion.tbody>
        </table>
      </div>
    </div>
  );
};