import { Card } from "@/components/ui/card";

export default function LoadingSkeleton() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <Card key={i} className="p-6">
          <div className="space-y-4 animate-pulse">
            <div className="flex items-center gap-3">
              <div className="h-8 w-20 bg-muted rounded" />
              <div className="h-6 w-6 bg-muted rounded-full" />
            </div>
            <div className="space-y-2">
              <div className="h-4 w-32 bg-muted rounded" />
              <div className="h-4 w-24 bg-muted rounded" />
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
