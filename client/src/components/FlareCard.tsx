import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin } from "lucide-react";

interface FlareCardProps {
  id: string;
  classType: string;
  peakTime: string;
  location?: string;
  activeRegion?: string;
  onClick?: () => void;
}

export default function FlareCard({ 
  classType, 
  peakTime, 
  location, 
  activeRegion,
  onClick 
}: FlareCardProps) {
  const getFlareColor = (type: string) => {
    const firstChar = type.charAt(0).toUpperCase();
    switch (firstChar) {
      case 'X': return 'bg-flare-x text-white';
      case 'M': return 'bg-flare-m text-white';
      case 'C': return 'bg-flare-c text-white';
      case 'B': return 'bg-flare-b text-white';
      default: return 'bg-muted text-muted-foreground';
    }
  };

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
      data-testid={`card-flare-${classType}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-3">
            <h3 className="text-2xl font-bold text-foreground" data-testid="text-class">
              {classType}
            </h3>
            <Badge className={`${getFlareColor(classType)} rounded-full h-6 w-6 p-0 flex items-center justify-center text-xs font-semibold`}>
              {classType.charAt(0)}
            </Badge>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span className="font-mono" data-testid="text-time">{formatTime(peakTime)}</span>
            </div>
            
            {activeRegion && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span data-testid="text-region">Active Region {activeRegion}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
