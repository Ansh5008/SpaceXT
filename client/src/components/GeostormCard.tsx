import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Zap, Clock, MapPin } from "lucide-react";

interface GeostormCardProps {
  id: string;
  kpIndex: number;
  startTime: string;
  observedTime?: string;
  allKpIndex?: number[];
  onClick?: () => void;
}

export default function GeostormCard({ 
  kpIndex, 
  startTime, 
  observedTime,
  allKpIndex,
  onClick 
}: GeostormCardProps) {
  const getStormLevel = (kp: number) => {
    if (kp >= 8) return { label: 'Severe', color: 'bg-flare-x text-white' };
    if (kp >= 6) return { label: 'Strong', color: 'bg-flare-m text-white' };
    if (kp >= 5) return { label: 'Moderate', color: 'bg-flare-c text-white' };
    return { label: 'Minor', color: 'bg-flare-b text-white' };
  };

  const storm = getStormLevel(kpIndex);

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <Card 
      className="p-6 hover-elevate active-elevate-2 cursor-pointer transition-all"
      onClick={onClick}
      data-testid="card-geostorm"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-3">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              <h3 className="text-2xl font-bold text-foreground" data-testid="text-kp-index">
                Kp {kpIndex}
              </h3>
            </div>
            <Badge className={`${storm.color} rounded-full px-3`} data-testid="badge-storm-level">
              {storm.label}
            </Badge>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span className="font-mono">{formatTime(startTime)}</span>
            </div>
            
            {observedTime && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>Observed: {formatTime(observedTime)}</span>
              </div>
            )}
          </div>

          {allKpIndex && allKpIndex.length > 0 && (
            <div className="mt-4 flex gap-1">
              {allKpIndex.slice(0, 8).map((kp, i) => (
                <div
                  key={i}
                  className={`h-2 flex-1 rounded-full ${
                    kp >= 6 ? 'bg-flare-x' : kp >= 5 ? 'bg-flare-c' : 'bg-muted'
                  }`}
                  title={`Kp ${kp}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
