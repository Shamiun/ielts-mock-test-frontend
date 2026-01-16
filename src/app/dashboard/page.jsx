import {
  PerformanceWidget,
  RecentTestsList,
  QuickStatsCard,
} from "@/components/Dashboard/DashboardWidgets";
import { BookOpen, Clock, Target, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold md:text-2xl">Dashboard</h1>
        <Button>Start New Test</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <QuickStatsCard
          title="Total Tests Taken"
          value="12"
          icon={Trophy}
          description="+2 from last week"
        />
        <QuickStatsCard
          title="Average Band"
          value="6.5"
          icon={Target}
          description="+0.5 improvement"
        />
        <QuickStatsCard
          title="Study Hours"
          value="24h"
          icon={Clock}
          description="In the last 30 days"
        />
        <QuickStatsCard
          title="Modules Completed"
          value="8"
          icon={BookOpen}
          description="Listening & Reading"
        />
      </div>

      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <PerformanceWidget />
        <div className="xl:col-span-2">
          <RecentTestsList />
        </div>
      </div>
    </div>
  );
}
