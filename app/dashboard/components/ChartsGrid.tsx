// app/dashboard/components/ChartsGrid.tsx
"use client"

import PatentChart from "./charts/PatentChart"
import FundingChart from "./charts/FundingChart"
import TRLDistributionChart from "./charts/TRLDistributionChart"
import ActivityFeed from "@/app/dashboard/components/ActivityFeed"

interface ChartsGridProps {
  widgets: {
    patents: boolean;
    funding: boolean;
    trl: boolean;
    activity: boolean;
  };
  timeRange: string;
}

export default function ChartsGrid({ widgets, timeRange }: ChartsGridProps) {
  return (
    <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 auto-rows-min">
      {/* Patent Chart - spans 2 columns - 🔄 HYBRID */}
      {widgets.patents && (
        <div className="col-span-1 md:col-span-2">
          <PatentChart timeRange={timeRange} />
        </div>
      )}
      
      {/* Funding Chart - spans 2 columns - 🔄 HYBRID */}
      {widgets.funding && (
        <div className="col-span-1 md:col-span-2">
          <FundingChart timeRange={timeRange} />
        </div>
      )}
      
      {/* TRL Distribution - spans 1 column - 🔄 HYBRID */}
      {widgets.trl && (
        <div className="col-span-1">
          <TRLDistributionChart />
        </div>
      )}
      
      {/* Activity Feed - spans 1 column - 🔄 HYBRID */}
      {widgets.activity && (
        <div className="col-span-1">
          <ActivityFeed />
        </div>
      )}
    </div>
  )
}