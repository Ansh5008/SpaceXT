import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Download, X } from "lucide-react";
import { setupInstallPrompt } from "@/lib/pwa";

export default function InstallPrompt() {
  const [showPrompt, setShowPrompt] = useState(false);
  const [installFn, setInstallFn] = useState<(() => Promise<void>) | null>(null);

  useEffect(() => {
    setupInstallPrompt((fn) => {
      setInstallFn(() => fn);
      setShowPrompt(true);
    });
  }, []);

  if (!showPrompt || !installFn) return null;

  const handleInstall = async () => {
    await installFn();
    setShowPrompt(false);
  };

  return (
    <Card className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-80 p-4 z-50 shadow-xl" data-testid="card-install-prompt">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Download className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold mb-1">Install Solar Flare Monitor</h3>
          <p className="text-sm text-muted-foreground mb-3">
            Get instant alerts and monitor space weather on your home screen
          </p>
          <div className="flex gap-2">
            <Button size="sm" onClick={handleInstall} data-testid="button-install">
              Install App
            </Button>
            <Button 
              size="sm" 
              variant="ghost" 
              onClick={() => setShowPrompt(false)}
              data-testid="button-dismiss-install"
            >
              Not Now
            </Button>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6"
          onClick={() => setShowPrompt(false)}
        >
          <X className="w-4 h-4" />
        </Button>
      </div>
    </Card>
  );
}
