import { AppLayout } from './components/layout/AppLayout';
import { TransactionsSection } from './components/transactions/TransactionsSection';
import { InsightsSection } from './components/insights/InsightsSection';
import { OverviewSection } from './components/dashboard/DashboardOverview';

function App() {
  return (
    <AppLayout>
      <OverviewSection />
      <TransactionsSection />
      <InsightsSection />
    </AppLayout>
  );
}

export default App;