import React from "react";
import { SummaryCards } from "../dashboard/SummaryCards";
import { TimeChart } from "../dashboard/TimeChart";
import { CategoryChart } from "../dashboard/CategoryChart";
import { useFinance } from "../../context/FinanceContext";
import { AnimatedSection } from "../common/AnimatedSection";

export const OverviewSection = () => {
  const { theme } = useFinance();

  const headingClass =
    theme === "dark"
      ? "font-gerbil text-base font-semibold text-slate-100"
      : "font-gerbil text-base font-semibold text-slate-900";
  return (
    <AnimatedSection className="space-y-4">
      <h2 className={headingClass}>Overview</h2>
      <SummaryCards />
      <div className="grid gap-4 md:grid-cols-2">
        <div className="min-w-0">
          <TimeChart />
        </div>
        <div className="min-w-0">
          <CategoryChart />
        </div>
      </div>
    </AnimatedSection>
  );
};
