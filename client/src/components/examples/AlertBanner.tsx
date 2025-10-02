import { useState } from 'react';
import AlertBanner from '../AlertBanner';

export default function AlertBannerExample() {
  const [showAlert, setShowAlert] = useState(true);

  if (!showAlert) {
    return (
      <div className="p-4">
        <p className="text-muted-foreground">Alert dismissed</p>
      </div>
    );
  }

  return (
    <AlertBanner
      message="X1.2 Class Flare Detected! Active Region 3842"
      onDismiss={() => setShowAlert(false)}
    />
  );
}
