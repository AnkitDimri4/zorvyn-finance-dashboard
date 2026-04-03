import React from 'react';
import { AppLayout } from './components/layout/AppLayout';
import { SummaryCards } from './components/dashboard/SummaryCards';
import { TimeChart } from './components/dashboard/TimeChart';
import { CategoryChart } from './components/dashboard/CategoryChart';
import { TransactionsSection } from './components/transactions/TransactionsSection';
import { InsightsSection } from './components/insights/InsightsSection';

function App() {
  return (
    <AppLayout>
      {/* Overview */}
      <section className="space-y-4">
        <h2 className="text-base font-semibold">Overview</h2>
        <SummaryCards />
        <div className="grid gap-4 md:grid-cols-2">
          <TimeChart />
          <CategoryChart />
        </div>
      </section>

      <TransactionsSection />

      <InsightsSection />
    </AppLayout>
  );
}

export default App;