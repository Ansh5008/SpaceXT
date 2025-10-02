import EducationalCard from '../EducationalCard';

export default function EducationalCardExample() {
  return (
    <div className="grid gap-4 md:grid-cols-2 p-4">
      <EducationalCard
        title="Understanding Solar Flares"
        description="Learn how solar flares form, their classification system (X, M, C, B), and their impact on Earth's magnetosphere and technology."
        type="student"
        topic="Astrophysics 101"
        onLearnMore={() => console.log('Learn about solar flares')}
      />
      <EducationalCard
        title="Geomagnetic Storm Research Data"
        description="Access historical Kp index data, magnetometer readings, and correlation studies between solar activity and geomagnetic disturbances."
        type="researcher"
        topic="Data & Analysis"
        onLearnMore={() => console.log('Access research data')}
      />
      <EducationalCard
        title="Aurora Science Explained"
        description="Discover the physics behind auroras, how they're formed by solar wind interactions, and why they appear at different latitudes."
        type="student"
        topic="Astronomy"
        onLearnMore={() => console.log('Learn about auroras')}
      />
    </div>
  );
}
