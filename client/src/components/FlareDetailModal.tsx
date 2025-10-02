import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin, Activity } from "lucide-react";

interface FlareDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  flare: {
    classType: string;
    peakTime: string;
    beginTime?: string;
    endTime?: string;
    activeRegion?: string;
    location?: string;
  } | null;
}

export default function FlareDetailModal({ isOpen, onClose, flare }: FlareDetailModalProps) {
  if (!flare) return null;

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
      month: 'long', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl" data-testid="modal-flare-detail">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <span className="text-3xl font-bold">{flare.classType}</span>
            <Badge className={`${getFlareColor(flare.classType)} rounded-full h-8 w-8 p-0 flex items-center justify-center`}>
              {flare.classType.charAt(0)}
            </Badge>
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6 pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span className="font-medium">Peak Time</span>
              </div>
              <p className="font-mono text-sm" data-testid="text-peak-time">{formatTime(flare.peakTime)}</p>
            </div>

            {flare.beginTime && (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Activity className="w-4 h-4" />
                  <span className="font-medium">Start Time</span>
                </div>
                <p className="font-mono text-sm">{formatTime(flare.beginTime)}</p>
              </div>
            )}

            {flare.endTime && (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Activity className="w-4 h-4" />
                  <span className="font-medium">End Time</span>
                </div>
                <p className="font-mono text-sm">{formatTime(flare.endTime)}</p>
              </div>
            )}

            {flare.activeRegion && (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span className="font-medium">Active Region</span>
                </div>
                <p className="text-sm" data-testid="text-active-region">{flare.activeRegion}</p>
              </div>
            )}
          </div>

          <div className="pt-4 border-t">
            <h4 className="text-sm font-medium text-muted-foreground mb-2">Classification Info</h4>
            <p className="text-sm text-foreground">
              {flare.classType.charAt(0) === 'X' && "X-class flares are the most intense solar flares. They can cause planet-wide radio blackouts and long-lasting radiation storms."}
              {flare.classType.charAt(0) === 'M' && "M-class flares are medium-sized and can cause brief radio blackouts affecting Earth's polar regions."}
              {flare.classType.charAt(0) === 'C' && "C-class flares are small with few noticeable consequences on Earth."}
              {flare.classType.charAt(0) === 'B' && "B-class flares are very small with minimal effects."}
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
