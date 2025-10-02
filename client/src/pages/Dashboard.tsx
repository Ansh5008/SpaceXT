import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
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
import { queryClient } from "@/lib/queryClient";
import type { SolarFlare, Geostorm } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { requestNotificationPermission, notifyXClassFlare, checkXClassFlare } from "@/lib/notifications";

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

interface Stats {
  totalFlares: number;
  criticalFlares: number;
  activeRegions: number;
  lastUpdated: string;
}

interface AuroraForecastData {
  kpIndex: number;
  visibility: 'high' | 'moderate' | 'low';
  locations: string[];
  lastUpdated: string;
}

export default function Dashboard() {
  const [selectedFlare, setSelectedFlare] = useState<any>(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const [showAlert, setShowAlert] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [notifiedFlares, setNotifiedFlares] = useState<Set<string>>(new Set());
  const { toast } = useToast();

  const { data: flares = [], isLoading: flaresLoading, error: flaresError } = useQuery<SolarFlare[]>({
    queryKey: ['/api/solar-flares'],
    refetchInterval: 6 * 60 * 60 * 1000,
    refetchIntervalInBackground: true,
  });

  const { data: geostorms = [], isLoading: geostormsLoading, error: geostormsError } = useQuery<Geostorm[]>({
    queryKey: ['/api/geostorms'],
    refetchInterval: 6 * 60 * 60 * 1000,
    refetchIntervalInBackground: true,
  });

  const { data: stats, error: statsError } = useQuery<Stats>({
    queryKey: ['/api/stats'],
    refetchInterval: 6 * 60 * 60 * 1000,
    refetchIntervalInBackground: true,
  });

  const { data: auroraData, error: auroraError } = useQuery<AuroraForecastData>({
    queryKey: ['/api/aurora-forecast'],
    refetchInterval: 6 * 60 * 60 * 1000,
    refetchIntervalInBackground: true,
  });

  useEffect(() => {
    requestNotificationPermission();
  }, []);

  useEffect(() => {
    if (flares && flares.length > 0) {
      flares.forEach((flare) => {
        if (checkXClassFlare(flare.classType) && !notifiedFlares.has(flare.flrID)) {
          notifyXClassFlare(flare.classType, flare.peakTime);
          setNotifiedFlares(prev => new Set(Array.from(prev).concat([flare.flrID])));
        }
      });
    }
  }, [flares, notifiedFlares]);

  const filteredFlares = activeFilter === "all" 
    ? flares 
    : flares.filter((f) => f.classType?.charAt(0) === activeFilter);

  const xClassCount = stats?.criticalFlares || 0;
  const activeRegionsCount = stats?.activeRegions || 0;
  const totalFlares = stats?.totalFlares || 0;

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['/api/solar-flares'] }),
        queryClient.invalidateQueries({ queryKey: ['/api/geostorms'] }),
        queryClient.invalidateQueries({ queryKey: ['/api/stats'] }),
        queryClient.invalidateQueries({ queryKey: ['/api/aurora-forecast'] }),
      ]);
      toast({
        title: "Data refreshed",
        description: "Latest solar activity data has been loaded.",
      });
    } catch (error) {
      toast({
        title: "Refresh failed",
        description: "Unable to fetch latest data. Please try again.",
        variant: "destructive",
      });
    } finally {
      setTimeout(() => setIsRefreshing(false), 500);
    }
  };

  const formatFlareForCard = (flare: SolarFlare) => ({
    id: flare.flrID,
    classType: flare.classType,
    peakTime: flare.peakTime,
    beginTime: flare.beginTime,
    endTime: flare.endTime,
    activeRegion: flare.activeRegionNum?.toString(),
    location: flare.sourceLocation,
  });

  const formatGeostormForCard = (storm: Geostorm) => {
    const kpValues = storm.allKpIndex?.map((k) => k.kpIndex) || [];
    const maxKp = Math.max(...kpValues, 0);
    
    return {
      id: storm.gstID,
      kpIndex: maxKp,
      startTime: storm.startTime,
      observedTime: storm.allKpIndex?.[0]?.observedTime,
      allKpIndex: kpValues,
    };
  };

  const hasErrors = flaresError || geostormsError || statsError || auroraError;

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
          lastUpdated={stats?.lastUpdated}
          onRefresh={handleRefresh}
          notificationCount={xClassCount}
          onNotificationClick={() => console.log('Show notifications')}
          isRefreshing={isRefreshing}
        />

        <main className="container mx-auto px-4 py-6 space-y-6">
          {hasErrors && (
            <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
              <p className="text-sm text-destructive-foreground">
                Unable to fetch some data from NASA DONKI. Please check your connection and try refreshing.
              </p>
            </div>
          )}

          <StatsBar
            totalFlares={totalFlares}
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
              {auroraData && (
                <AuroraForecast
                  visibility={auroraData.visibility}
                  kpIndex={auroraData.kpIndex}
                  locations={auroraData.locations}
                />
              )}

              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="text-2xl font-bold" data-testid="text-section-title">Recent Solar Flares</h2>
                </div>

                <FilterTabs
                  activeFilter={activeFilter}
                  onFilterChange={setActiveFilter}
                />

                {flaresLoading ? (
                  <LoadingSkeleton />
                ) : flaresError ? (
                  <EmptyState
                    message="Failed to Load Flares"
                    description="Unable to fetch solar flare data. Please try refreshing the page."
                  />
                ) : filteredFlares.length === 0 ? (
                  <EmptyState
                    message={`No ${activeFilter === 'all' ? '' : activeFilter + '-Class'} Flares Found`}
                    description="Check back later for updates on solar activity."
                  />
                ) : (
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3" data-testid="grid-flares">
                    {filteredFlares.map((flare) => (
                      <FlareCard
                        key={flare.flrID}
                        {...formatFlareForCard(flare)}
                        onClick={() => setSelectedFlare(formatFlareForCard(flare))}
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
                
                {geostormsLoading ? (
                  <LoadingSkeleton />
                ) : geostormsError ? (
                  <EmptyState
                    message="Failed to Load Geostorms"
                    description="Unable to fetch geomagnetic storm data. Please try refreshing the page."
                  />
                ) : geostorms.length === 0 ? (
                  <EmptyState
                    message="No Recent Geostorms"
                    description="No geomagnetic storms detected in the last 7 days."
                  />
                ) : (
                  <div className="grid gap-4 md:grid-cols-2" data-testid="grid-geostorms">
                    {geostorms.map((storm) => (
                      <GeostormCard
                        key={storm.gstID}
                        {...formatGeostormForCard(storm)}
                        onClick={() => console.log('Geostorm clicked', storm.gstID)}
                      />
                    ))}
                  </div>
                )}
              </div>

              {auroraData && (
                <AuroraForecast
                  visibility={auroraData.visibility}
                  kpIndex={auroraData.kpIndex}
                  locations={auroraData.locations}
                />
              )}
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
