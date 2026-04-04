import React, { useState } from "react";
import { FiltersBar } from "./FiltersBar";
import { TransactionsTable } from "./TransactionsTable";
import { useFinance } from "../../context/FinanceContext";
import { AddTransactionModal } from "./AddTransactionModal";
import { AnimatedSection } from "../common/AnimatedSection";
import { EditTransactionModal } from "./EditTransactionModal";
import type { Transaction } from "../../types";

export const TransactionsSection = () => {
  const { role, theme } = useFinance();

  const [openAdd, setOpenAdd] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);

  const headingClass =
    theme === "dark"
      ? "text-base font-gerbil text-slate-100"
      : "text-base font-gerbil text-slate-900";

  const addBtnClass =
    "rounded-md bg-emerald-500 px-3 py-1 text-xs font-medium text-slate-950 hover:bg-emerald-400 transition-transform active:scale-95";

  return (
    <AnimatedSection className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className={headingClass}>Transactions</h2>
        {role === "admin" && (
          <button
            type="button"
            onClick={() => setOpenAdd(true)}
            className={addBtnClass}
          >
            + Add transaction
          </button>
        )}
      </div>

      <FiltersBar />

      <TransactionsTable
        onEdit={(tx) => {
          setEditingTx(tx);
          setOpenEdit(true);
        }}
      />

      <AddTransactionModal open={openAdd} onClose={() => setOpenAdd(false)} />

      <EditTransactionModal
        open={openEdit}
        transaction={editingTx}
        onClose={() => {
          setOpenEdit(false);
          setEditingTx(null);
        }}
      />
    </AnimatedSection>
  );
};