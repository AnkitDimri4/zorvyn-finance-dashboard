import React, { useMemo } from "react";
import { useFinance } from "../../context/FinanceContext";
import { groupByMonth } from "../../utils/aggregate";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { motion } from "framer-motion";

export const TimeChart = () => {
  const { filteredTransactions, theme, loading } = useFinance();

  const data = useMemo(
    () => groupByMonth(filteredTransactions),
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

    return (
      <div className={emptyClass}>
        No data available for the selected filters.
      </div>
    );
  }

  const containerClass =
    theme === "dark"
      ? "rounded-xl border border-slate-800 bg-slate-900/60 p-5"
      : "rounded-xl border border-slate-200 bg-white p-5 shadow-sm";

  const titleClass =
    theme === "dark"
      ? "mb-4 text-sm font-gerbil text-slate-200"
      : "mb-4 text-sm font-gerbil text-slate-900";

  const gridColor = theme === "dark" ? "#1f2937" : "#e5e7eb";
  const axisColor = "#6b7280";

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
      <h3 className={titleClass}>Balance trend by month</h3>
      <div className="w-full" style={{ height: 270 }}>
        <ResponsiveContainer width="100%" height={270}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis
              dataKey="month"
              stroke={axisColor}
              interval="preserveStartEnd"
              tick={{ fontSize: 11 }}
            />
            <YAxis stroke={axisColor} tick={{ fontSize: 11 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#020617",
                borderColor: "#1f2937",
                borderRadius: 8,
              }}
              labelStyle={{ color: "#e5e7eb" }}
            />
            <Line
              type="monotone"
              dataKey="balance"
              stroke="#22c55e"
              strokeWidth={2}
              dot={{ r: 3 }}
              isAnimationActive
              animationDuration={450}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};
