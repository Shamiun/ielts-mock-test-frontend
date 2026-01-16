import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Clock, Trophy } from "lucide-react";

export function PerformanceWidget() {
  return (
    <Card className="col-span-4 lg:col-span-3">
      <CardHeader>
        <CardTitle>Performance Overview</CardTitle>
        <CardDescription>
          Your progress across all 4 IELTS modules.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">Listening</span>
              <span className="text-muted-foreground">7.5 / 9.0</span>
            </div>
            <div className="h-2 w-full rounded-full bg-secondary">
              <div className="h-full w-[80%] rounded-full bg-primary" />
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">Reading</span>
              <span className="text-muted-foreground">6.5 / 9.0</span>
            </div>
            <div className="h-2 w-full rounded-full bg-secondary">
              <div className="h-full w-[70%] rounded-full bg-primary" />
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">Writing</span>
              <span className="text-muted-foreground">6.0 / 9.0</span>
            </div>
            <div className="h-2 w-full rounded-full bg-secondary">
              <div className="h-full w-[65%] rounded-full bg-primary" />
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">Speaking</span>
              <span className="text-muted-foreground">Pending</span>
            </div>
            <div className="h-2 w-full rounded-full bg-secondary">
              <div className="h-full w-[0%] rounded-full bg-primary" />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function RecentTestsList() {
  const tests = [
    {
      title: "Mock Test #5 - Full Test",
      date: "Today, 10:00 AM",
      status: "In Progress",
    },
    {
      title: "Listening Practice #12",
      date: "Jan 7, 2024",
      status: "Completed (7.5)",
    },
    {
      title: "Reading Practice #08",
      date: "Jan 5, 2024",
      status: "Completed (6.0)",
    },
  ];

  return (
    <Card className="col-span-4 lg:col-span-3">
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>
          Continue where you left off or review past attempts.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {tests.map((test, index) => (
            <div
              key={index}
              className="flex items-center justify-between rounded-lg border p-4 hover:bg-muted/50 transition-colors"
            >
              <div className="space-y-1">
                <p className="font-medium leading-none">{test.title}</p>
                <p className="text-sm text-muted-foreground">{test.date}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-muted-foreground">
                  {test.status}
                </span>
                <Button size="icon" variant="ghost">
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export function QuickStatsCard({ title, value, icon: Icon, description }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
