import React, { useMemo } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { groupExpensesByCategory } from '../../utils/aggregate';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const COLORS = [
  '#22c55e',
  '#38bdf8',
  '#f97316',
  '#a855f7',
  '#f43f5e',
  '#eab308',
  '#14b8a6',
  '#fb7185',
];

export const CategoryChart = () => {
  const { filteredTransactions } = useFinance();
  const data = useMemo(
    () => groupExpensesByCategory(filteredTransactions),
    [filteredTransactions],
  );

  if (!data.length) {
    return (
      <div className="flex h-48 items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-900/40 text-sm text-slate-500">
        No expense data to show.
      </div>
    );
  }

  return (
    <div className="h-64 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
      <h3 className="mb-3 text-sm font-medium text-slate-200">
        Spending by category
      </h3>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="amount"
            nameKey="category"
            cx="50%"
            cy="50%"
            outerRadius={80}
            paddingAngle={3}
          >
            {data.map((entry, index) => (
              <Cell
                key={entry.category}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: '#020617',
              borderColor: '#1f2937',
              borderRadius: 8,
            }}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};