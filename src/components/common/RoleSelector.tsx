import React from 'react';
import { useFinance } from '../../context/FinanceContext';
import { motion } from 'framer-motion';

export const RoleSelector = () => {
  const { role, setRole, theme } = useFinance();

  const labelClass =
    theme === 'dark'
      ? 'text-xs text-slate-400'
      : 'text-xs text-slate-600';

  const selectClass =
    theme === 'dark'
      ? 'rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-100'
      : 'rounded-md border border-slate-300 bg-white px-2 py-1 text-xs text-slate-800';

  return (
    <motion.div
      className="flex items-center gap-2 text-sm"
      whileHover={{ scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
    >
      <span className={labelClass}>Role:</span>
      <motion.select
        whileTap={{ scale: 0.97 }}
        value={role}
        onChange={(e) => setRole(e.target.value as 'viewer' | 'admin')}
        className={selectClass}
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </motion.select>
    </motion.div>
  );
};