import React, { useMemo } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { groupByMonth } from '../../utils/aggregate';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';

export const TimeChart = () => {
  const { filteredTransactions } = useFinance();

  const data = useMemo(
    () => groupByMonth(filteredTransactions),
    [filteredTransactions],
  );

  if (!data.length) {
    return (
      <div className="flex h-48 items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-900/40 text-sm text-slate-500">
        No data available for the selected filters.
      </div>
    );
  }

  return (
    <div className="h-64 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
      <h3 className="mb-3 text-sm font-medium text-slate-200">
        Balance trend by month
      </h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
          <XAxis dataKey="month" stroke="#9ca3af" />
          <YAxis stroke="#9ca3af" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#020617',
              borderColor: '#1f2937',
              borderRadius: 8,
            }}
          />
          <Line
            type="monotone"
            dataKey="balance"
            stroke="#22c55e"
            strokeWidth={2}
            dot={{ r: 3 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};