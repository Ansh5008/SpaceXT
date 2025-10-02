import AuroraForecast from '../AuroraForecast';

export default function AuroraForecastExample() {
  return (
    <div className="p-4 space-y-4">
      <AuroraForecast
        visibility="high"
        kpIndex={8}
        locations={['Alaska', 'Northern Canada', 'Iceland', 'Northern Scandinavia']}
      />
      <AuroraForecast
        visibility="moderate"
        kpIndex={5}
        locations={['Scotland', 'Southern Canada', 'Northern US']}
      />
    </div>
  );
}
