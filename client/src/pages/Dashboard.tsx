import { useState } from "react";
import Header from "@/components/Header";
import StatsBar from "@/components/StatsBar";
import FilterTabs from "@/components/FilterTabs";
import FlareCard from "@/components/FlareCard";
import FlareDetailModal from "@/components/FlareDetailModal";
import AlertBanner from "@/components/AlertBanner";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import EmptyState from "@/components/EmptyState";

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

  const handleRefresh = () => {
    setIsRefreshing(true);
    console.log('Refreshing data...');
    setTimeout(() => setIsRefreshing(false), 1000);
  };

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
