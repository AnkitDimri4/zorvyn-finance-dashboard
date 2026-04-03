import React from 'react';
import { RoleSelector } from '../common/RoleSelector';

export const AppLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-900/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div>
            <h1 className="text-lg font-semibold">Zorvyn Finance Dashboard</h1>
            <p className="text-xs text-slate-400">
              Track balance, transactions, and spending insights
            </p>
          </div>
          <RoleSelector />
        </div>
      </header>
      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6">
        {children}
      </main>
    </div>
  );
};