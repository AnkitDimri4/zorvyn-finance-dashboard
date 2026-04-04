import React, { useMemo } from "react";
import { useFinance } from "../../context/FinanceContext";
import { groupExpensesByCategory } from "../../utils/aggregate";
import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { motion } from "framer-motion";

const COLORS = [
  "#22c55e",
  "#38bdf8",
  "#f97316",
  "#a855f7",
  "#f43f5e",
  "#eab308",
  "#14b8a6",
  "#fb7185",
];

export const CategoryChart = () => {
  const { filteredTransactions, theme, loading } = useFinance();
  const data = useMemo(
    () =>
      groupExpensesByCategory(filteredTransactions).map((item, index) => ({
        ...item,
        fill: COLORS[index % COLORS.length],
      })),
    [filteredTransactions],
  );

  if (loading) {
    const skeletonClass =
      theme === "dark"
        ? "h-80 rounded-xl border border-slate-800 bg-slate-900/60 animate-pulse"
        : "h-80 rounded-xl border border-slate-200 bg-white shadow-sm animate-pulse";

    return <div className={skeletonClass} />;
  }

  if (!data.length) {
    const emptyClass =
      theme === "dark"
        ? "flex h-56 items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-900/40 text-sm text-slate-500"
        : "flex h-56 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-sm text-slate-500";

    return <div className={emptyClass}>No expense data to show.</div>;
  }

  const containerClass =
    theme === "dark"
      ? "rounded-xl border border-slate-800 bg-slate-900/60 p-5"
      : "rounded-xl border border-slate-200 bg-white p-5 shadow-sm";

  const titleClass =
    theme === "dark"
      ? "mb-4 text-sm font-gerbil text-slate-200"
      : "mb-4 text-sm font-gerbil text-slate-900";

  return (
    <motion.div
      className={containerClass + " h-80"}
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      whileHover={{
        y: -3,
        boxShadow:
          theme === "dark"
            ? "0 18px 45px rgba(15,23,42,0.75)"
            : "0 18px 45px rgba(15,23,42,0.18)",
      }}
    >
      <h3 className={titleClass}>Spending by category</h3>
      <div className="w-full" style={{ height: 280 }}>
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={data}
              dataKey="amount"
              nameKey="category"
              cx="40%"
              cy="50%"
              outerRadius={90}
              paddingAngle={3}
              isAnimationActive
              animationBegin={0}
              animationDuration={450}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#020617",
                borderColor: "#1f2937",
                borderRadius: 8,
              }}
              labelStyle={{ color: "#e5e7eb" }}
            />
            <Legend
              layout="vertical"
              align="right"
              verticalAlign="middle"
              wrapperStyle={{ paddingLeft: 8, fontSize: 11 }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};