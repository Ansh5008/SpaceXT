import { useState } from 'react';
import FlareDetailModal from '../FlareDetailModal';
import { Button } from '@/components/ui/button';

export default function FlareDetailModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  const sampleFlare = {
    classType: 'X1.2',
    peakTime: '2025-10-02T14:30:00Z',
    beginTime: '2025-10-02T14:15:00Z',
    endTime: '2025-10-02T14:45:00Z',
    activeRegion: '3842',
    location: 'S15W30'
  };

  return (
    <div className="p-4">
      <Button onClick={() => setIsOpen(true)} data-testid="button-open-modal">
        Open Flare Details
      </Button>
      <FlareDetailModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        flare={sampleFlare}
      />
    </div>
  );
}
