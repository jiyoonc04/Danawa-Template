import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function ModelCardSkeleton() {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          {/* Rank Badge Skeleton */}
          <Skeleton className="w-10 h-10 rounded-md flex-shrink-0" />

          {/* Model Info Skeleton */}
          <div className="flex-1 min-w-0 space-y-3">
            <div className="space-y-1.5">
              <Skeleton className="h-3 w-16" />
              <Skeleton className="h-5 w-32" />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="space-y-1.5">
                <Skeleton className="h-3 w-10" />
                <Skeleton className="h-4 w-14" />
              </div>
              <div className="space-y-1.5">
                <Skeleton className="h-3 w-10" />
                <Skeleton className="h-4 w-14" />
              </div>
              <div className="space-y-1.5">
                <Skeleton className="h-3 w-10" />
                <Skeleton className="h-4 w-12" />
              </div>
            </div>
          </div>

          {/* Button Skeleton */}
          <Skeleton className="w-9 h-9 rounded-md flex-shrink-0" />
        </div>
      </CardContent>
    </Card>
  );
}
