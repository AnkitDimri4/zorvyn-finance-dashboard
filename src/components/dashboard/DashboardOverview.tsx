import { SummaryCards } from '../dashboard/SummaryCards';
import { TimeChart } from '../dashboard/TimeChart';

<section className="space-y-4">
  <h2 className="text-base font-semibold">Overview</h2>
  <SummaryCards />
  <div className="grid gap-4 md:grid-cols-2">
    <TimeChart />
    {/* CategoryChart will go in the second column */}
  </div>
</section>