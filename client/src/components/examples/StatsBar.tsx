import StatsBar from '../StatsBar';

export default function StatsBarExample() {
  return (
    <div className="p-4">
      <StatsBar
        totalFlares={47}
        activeRegions={5}
        criticalFlares={2}
      />
    </div>
  );
}
