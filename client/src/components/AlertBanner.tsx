import { X, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AlertBannerProps {
  message: string;
  onDismiss: () => void;
}

export default function AlertBanner({ message, onDismiss }: AlertBannerProps) {
  return (
    <div 
      className="fixed top-0 left-0 right-0 bg-destructive text-destructive-foreground p-4 z-50 animate-in slide-in-from-top"
      data-testid="banner-alert"
    >
      <div className="container mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 animate-pulse" />
          <p className="font-semibold" data-testid="text-alert-message">{message}</p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onDismiss}
          className="text-destructive-foreground hover:bg-destructive-foreground/10"
          data-testid="button-dismiss-alert"
        >
          <X className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}
