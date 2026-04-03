import React from 'react';
import { useFinance } from '../../context/FinanceContext';

export const RoleSelector = () => {
  const { role, setRole } = useFinance();

  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="text-slate-400">Role:</span>
      <select
        value={role}
        onChange={(e) => setRole(e.target.value as 'viewer' | 'admin')}
        className="rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-100"
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  );
};