import { Card } from "@/components/ui/card";
import { Sparkles, MapPin } from "lucide-react";

interface AuroraForecastProps {
  visibility: 'high' | 'moderate' | 'low';
  locations: string[];
  kpIndex: number;
}

export default function AuroraForecast({ visibility, locations, kpIndex }: AuroraForecastProps) {
  const getVisibilityColor = () => {
    switch (visibility) {
      case 'high': return 'text-status-online';
      case 'moderate': return 'text-status-away';
      case 'low': return 'text-muted-foreground';
    }
  };

  return (
    <Card className="p-6" data-testid="card-aurora-forecast">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
          <Sparkles className={`w-6 h-6 ${getVisibilityColor()}`} />
        </div>
        
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-lg font-semibold">Aurora Forecast</h3>
            <span className={`text-sm font-medium capitalize ${getVisibilityColor()}`} data-testid="text-visibility">
              {visibility} Visibility
            </span>
          </div>
          
          <p className="text-sm text-muted-foreground mb-3">
            Current Kp Index: <span className="font-mono font-semibold text-foreground">{kpIndex}</span>
          </p>

          {locations.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span className="font-medium">Best Viewing Locations:</span>
              </div>
              <div className="flex flex-wrap gap-2" data-testid="container-locations">
                {locations.map((location, i) => (
                  <span key={i} className="text-xs bg-muted px-2 py-1 rounded">
                    {location}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
