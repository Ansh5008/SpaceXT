import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Database, Download, ExternalLink } from "lucide-react";

interface DatasetProps {
  name: string;
  description: string;
  format: string;
  lastUpdated: string;
}

export default function ResearchDataPanel() {
  const datasets: DatasetProps[] = [
    {
      name: "Solar Flare Archive",
      description: "Complete historical data from NASA DONKI API",
      format: "JSON/CSV",
      lastUpdated: "2 hours ago"
    },
    {
      name: "Geomagnetic Storm Events",
      description: "Kp index readings and storm classifications",
      format: "JSON/CSV",
      lastUpdated: "1 hour ago"
    },
    {
      name: "Aurora Visibility Data",
      description: "Real-time and forecasted aurora visibility zones",
      format: "JSON",
      lastUpdated: "30 minutes ago"
    }
  ];

  return (
    <Card className="p-6" data-testid="panel-research-data">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Database className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-semibold">Research Data Access</h3>
          <p className="text-sm text-muted-foreground">Scientific datasets for analysis</p>
        </div>
      </div>

      <div className="space-y-3">
        {datasets.map((dataset, i) => (
          <div 
            key={i} 
            className="flex items-start justify-between gap-4 p-4 rounded-lg bg-muted/50 hover-elevate"
            data-testid={`dataset-${i}`}
          >
            <div className="flex-1 min-w-0">
              <h4 className="font-medium mb-1">{dataset.name}</h4>
              <p className="text-sm text-muted-foreground mb-2">{dataset.description}</p>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span>Format: {dataset.format}</span>
                <span>•</span>
                <span>Updated: {dataset.lastUpdated}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => console.log('Download', dataset.name)}
                data-testid={`button-download-${i}`}
              >
                <Download className="w-4 h-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => console.log('View', dataset.name)}
                data-testid={`button-view-${i}`}
              >
                <ExternalLink className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
