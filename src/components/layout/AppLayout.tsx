import React from "react";
import { RoleSelector } from "../common/RoleSelector";
import { ThemeToggle } from "../common/ThemeToggle";
import { useFinance } from "../../context/FinanceContext";
import { motion } from "framer-motion";
import { OnlineIndicator } from "../common/OnlineIndicator";

export const AppLayout = ({ children }: { children: React.ReactNode }) => {
  const { theme } = useFinance();

  const rootClass =
    theme === "dark"
      ? "min-h-screen bg-slate-950 text-slate-100"
      : "min-h-screen bg-slate-100 text-slate-900";

  const headerClass =
    theme === "dark"
      ? "border-b border-slate-800 bg-slate-900/70"
      : "border-b border-slate-300 bg-white/80";

  const subtitleClass =
    theme === "dark"
      ? "text-xs text-slate-400 font-gerbil"
      : "text-xs text-slate-500 font-gerbil";

  return (
    <div className={rootClass}>
      <motion.header
        className={`${headerClass} backdrop-blur`}
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div>
            <div className="flex items-center gap-2">
              <img src="/banknote.svg" alt="Zorvyn logo" className="h-6 w-6" />
              <h1 className="text-lg font-gerbil">Zorvyn Finance Dashboard</h1>
            </div>
            <p className={subtitleClass}>
              Track balance, transactions, and spending insights
            </p>
          </div>
          <div className="flex items-center gap-3">
            <OnlineIndicator />
            <ThemeToggle />
            <RoleSelector />
          </div>
        </div>
      </motion.header>

      <motion.main
        className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: "easeOut", delay: 0.05 }}
      >
        {children}
      </motion.main>
    </div>
  );
};
