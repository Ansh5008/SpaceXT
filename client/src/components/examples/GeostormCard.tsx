import GeostormCard from '../GeostormCard';

export default function GeostormCardExample() {
  return (
    <div className="grid gap-4 md:grid-cols-2 p-4">
      <GeostormCard
        id="1"
        kpIndex={8}
        startTime="2025-10-02T12:00:00Z"
        observedTime="2025-10-02T12:30:00Z"
        allKpIndex={[6, 7, 8, 7, 6, 5, 4, 3]}
        onClick={() => console.log('Severe geostorm clicked')}
      />
      <GeostormCard
        id="2"
        kpIndex={5}
        startTime="2025-10-02T06:00:00Z"
        allKpIndex={[4, 5, 5, 4, 3, 3, 2, 2]}
        onClick={() => console.log('Moderate geostorm clicked')}
      />
    </div>
  );
}
