import FlareCard from '../FlareCard';

export default function FlareCardExample() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 p-4">
      <FlareCard
        id="1"
        classType="X1.2"
        peakTime="2025-10-02T14:30:00Z"
        activeRegion="3842"
        onClick={() => console.log('X-class flare clicked')}
      />
      <FlareCard
        id="2"
        classType="M5.8"
        peakTime="2025-10-02T08:15:00Z"
        activeRegion="3841"
        onClick={() => console.log('M-class flare clicked')}
      />
      <FlareCard
        id="3"
        classType="C2.4"
        peakTime="2025-10-01T22:45:00Z"
        activeRegion="3840"
        onClick={() => console.log('C-class flare clicked')}
      />
    </div>
  );
}
