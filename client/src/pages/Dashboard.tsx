import { useState } from "react";
import Header from "@/components/Header";
import StatsBar from "@/components/StatsBar";
import FilterTabs from "@/components/FilterTabs";
import FlareCard from "@/components/FlareCard";
import FlareDetailModal from "@/components/FlareDetailModal";
import AlertBanner from "@/components/AlertBanner";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import EmptyState from "@/components/EmptyState";
import GeostormCard from "@/components/GeostormCard";
import AuroraForecast from "@/components/AuroraForecast";
import EducationalCard from "@/components/EducationalCard";
import ResearchDataPanel from "@/components/ResearchDataPanel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// TODO: remove mock functionality - this is sample data for the prototype
const mockFlares = [
  {
    id: "1",
    classType: "X1.2",
    peakTime: "2025-10-02T14:30:00Z",
    beginTime: "2025-10-02T14:15:00Z",
    endTime: "2025-10-02T14:45:00Z",
    activeRegion: "3842",
    location: "S15W30"
  },
  {
    id: "2",
    classType: "M5.8",
    peakTime: "2025-10-02T08:15:00Z",
    beginTime: "2025-10-02T08:00:00Z",
    endTime: "2025-10-02T08:30:00Z",
    activeRegion: "3841",
  },
  {
    id: "3",
    classType: "X2.1",
    peakTime: "2025-10-02T03:22:00Z",
    beginTime: "2025-10-02T03:10:00Z",
    endTime: "2025-10-02T03:35:00Z",
    activeRegion: "3842",
  },
  {
    id: "4",
    classType: "C2.4",
    peakTime: "2025-10-01T22:45:00Z",
    activeRegion: "3840",
  },
  {
    id: "5",
    classType: "M1.3",
    peakTime: "2025-10-01T18:10:00Z",
    activeRegion: "3841",
  },
  {
    id: "6",
    classType: "B8.2",
    peakTime: "2025-10-01T15:30:00Z",
    activeRegion: "3839",
  },
];

const mockGeostorms = [
  {
    id: "1",
    kpIndex: 8,
    startTime: "2025-10-02T12:00:00Z",
    observedTime: "2025-10-02T12:30:00Z",
    allKpIndex: [6, 7, 8, 7, 6, 5, 4, 3]
  },
  {
    id: "2",
    kpIndex: 5,
    startTime: "2025-10-02T06:00:00Z",
    allKpIndex: [4, 5, 5, 4, 3, 3, 2, 2]
  },
];

const educationalContent = [
  {
    title: "Understanding Solar Flares",
    description: "Learn how solar flares form, their classification system (X, M, C, B), and their impact on Earth's magnetosphere and technology.",
    type: "student" as const,
    topic: "Astrophysics 101"
  },
  {
    title: "Geomagnetic Storm Research Data",
    description: "Access historical Kp index data, magnetometer readings, and correlation studies between solar activity and geomagnetic disturbances.",
    type: "researcher" as const,
    topic: "Data & Analysis"
  },
  {
    title: "Aurora Science Explained",
    description: "Discover the physics behind auroras, how they're formed by solar wind interactions, and why they appear at different latitudes.",
    type: "student" as const,
    topic: "Astronomy"
  },
  {
    title: "Space Weather Impact Studies",
    description: "Explore research on how solar activity affects satellite operations, power grids, and communication systems on Earth.",
    type: "researcher" as const,
    topic: "Applied Science"
  },
];

export default function Dashboard() {
  const [selectedFlare, setSelectedFlare] = useState<typeof mockFlares[0] | null>(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const [showAlert, setShowAlert] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const filteredFlares = activeFilter === "all" 
    ? mockFlares 
    : mockFlares.filter(f => f.classType.charAt(0) === activeFilter);

  const xClassCount = mockFlares.filter(f => f.classType.charAt(0) === 'X').length;
  const activeRegionsCount = new Set(mockFlares.map(f => f.activeRegion)).size;
  const currentKpIndex = mockGeostorms[0]?.kpIndex || 0;

  const handleRefresh = () => {
    setIsRefreshing(true);
    console.log('Refreshing data...');
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  const auroraVisibility = currentKpIndex >= 6 ? 'high' : currentKpIndex >= 4 ? 'moderate' : 'low';
  const auroraLocations = currentKpIndex >= 6 
    ? ['Alaska', 'Northern Canada', 'Iceland', 'Northern Scandinavia']
    : currentKpIndex >= 4 
    ? ['Scotland', 'Southern Canada', 'Northern US']
    : ['Arctic Circle Only'];

  return (
    <div className="min-h-screen bg-background">
      {showAlert && xClassCount > 0 && (
        <AlertBanner
          message={`Critical Alert: ${xClassCount} X-Class Flare${xClassCount > 1 ? 's' : ''} Detected in Last 24h`}
          onDismiss={() => setShowAlert(false)}
        />
      )}

      <div className={showAlert && xClassCount > 0 ? "pt-16" : ""}>
        <Header
          lastUpdated={new Date().toISOString()}
          onRefresh={handleRefresh}
          notificationCount={xClassCount}
          onNotificationClick={() => console.log('Show notifications')}
          isRefreshing={isRefreshing}
        />

        <main className="container mx-auto px-4 py-6 space-y-6">
          <StatsBar
            totalFlares={mockFlares.length}
            activeRegions={activeRegionsCount}
            criticalFlares={xClassCount}
          />

          <Tabs defaultValue="overview" className="w-full" data-testid="tabs-main">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
              <TabsTrigger value="geostorms" data-testid="tab-geostorms">Geostorms</TabsTrigger>
              <TabsTrigger value="research" data-testid="tab-research">For Researchers</TabsTrigger>
              <TabsTrigger value="education" data-testid="tab-education">Learn</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6 mt-6">
              <AuroraForecast
                visibility={auroraVisibility}
                kpIndex={currentKpIndex}
                locations={auroraLocations}
              />

              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="text-2xl font-bold" data-testid="text-section-title">Recent Solar Flares</h2>
                </div>

                <FilterTabs
                  activeFilter={activeFilter}
                  onFilterChange={setActiveFilter}
                />

                {isLoading ? (
                  <LoadingSkeleton />
                ) : filteredFlares.length === 0 ? (
                  <EmptyState
                    message={`No ${activeFilter === 'all' ? '' : activeFilter + '-Class'} Flares Found`}
                    description="Check back later for updates on solar activity."
                  />
                ) : (
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3" data-testid="grid-flares">
                    {filteredFlares.map((flare) => (
                      <FlareCard
                        key={flare.id}
                        {...flare}
                        onClick={() => setSelectedFlare(flare)}
                      />
                    ))}
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="geostorms" className="space-y-6 mt-6">
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">Geomagnetic Storms</h2>
                <p className="text-muted-foreground">
                  Monitor geomagnetic activity and Kp index readings. Severe storms (Kp ≥ 6) can cause aurora visibility at lower latitudes and affect satellites and power grids.
                </p>
                
                <div className="grid gap-4 md:grid-cols-2" data-testid="grid-geostorms">
                  {mockGeostorms.map((storm) => (
                    <GeostormCard
                      key={storm.id}
                      {...storm}
                      onClick={() => console.log('Geostorm clicked', storm.id)}
                    />
                  ))}
                </div>
              </div>

              <AuroraForecast
                visibility={auroraVisibility}
                kpIndex={currentKpIndex}
                locations={auroraLocations}
              />
            </TabsContent>

            <TabsContent value="research" className="space-y-6 mt-6">
              <div className="space-y-4">
                <div>
                  <h2 className="text-2xl font-bold mb-2">For Scientists & Researchers</h2>
                  <p className="text-muted-foreground">
                    Access real-time and historical data from NASA's DONKI system for your research and analysis.
                  </p>
                </div>

                <ResearchDataPanel />

                <div className="grid gap-4 md:grid-cols-2">
                  {educationalContent
                    .filter(item => item.type === 'researcher')
                    .map((item, i) => (
                      <EducationalCard
                        key={i}
                        {...item}
                        onLearnMore={() => console.log('Learn more:', item.title)}
                      />
                    ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="education" className="space-y-6 mt-6">
              <div className="space-y-4">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Educational Resources</h2>
                  <p className="text-muted-foreground">
                    Learn about astrophysics, astronomy, and space weather through interactive content and real-world data.
                  </p>
                </div>

                <div className="grid gap-4 md:grid-cols-2" data-testid="grid-education">
                  {educationalContent.map((item, i) => (
                    <EducationalCard
                      key={i}
                      {...item}
                      onLearnMore={() => console.log('Learn more:', item.title)}
                    />
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </main>

        <FlareDetailModal
          isOpen={!!selectedFlare}
          onClose={() => setSelectedFlare(null)}
          flare={selectedFlare}
        />
      </div>
    </div>
  );
}
