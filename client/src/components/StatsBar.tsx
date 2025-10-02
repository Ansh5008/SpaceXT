import { Card } from "@/components/ui/card";
import { Activity, TrendingUp } from "lucide-react";

interface StatsBarProps {
  totalFlares: number;
  activeRegions: number;
  criticalFlares: number;
}

export default function StatsBar({ totalFlares, activeRegions, criticalFlares }: StatsBarProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Total Flares (24h)</p>
            <p className="text-2xl font-bold mt-1" data-testid="text-total-flares">{totalFlares}</p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Activity className="w-5 h-5 text-primary" />
          </div>
        </div>
      </Card>

      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Active Regions</p>
            <p className="text-2xl font-bold mt-1" data-testid="text-active-regions">{activeRegions}</p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-chart-2/10 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-chart-2" />
          </div>
        </div>
      </Card>

      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Critical (X-Class)</p>
            <p className="text-2xl font-bold mt-1 text-flare-x" data-testid="text-critical-flares">{criticalFlares}</p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-flare-x/10 flex items-center justify-center">
            <Activity className="w-5 h-5 text-flare-x" />
          </div>
        </div>
      </Card>
    </div>
  );
}
