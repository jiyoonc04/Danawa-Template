import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Header } from "@/components/header";
import { FilterControls } from "@/components/filter-controls";
import { RisingModelCard } from "@/components/rising-model-card";
import { StatsSummary } from "@/components/stats-summary";
import { ModelCardSkeleton } from "@/components/model-card-skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { RisingModel, FilterOptions, AvailableMonths } from "@shared/schema";

export default function Dashboard() {
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({
    nation: "domestic",
    month: "",
    minSales: 300,
    excludeNewEntries: false,
  });

  // Fetch available months
  const {
    data: monthsData,
    isLoading: isLoadingMonths,
  } = useQuery<AvailableMonths>({
    queryKey: ["/api/months"],
  });

  // Set initial month when data loads
  useEffect(() => {
    if (monthsData && !filters.month) {
      setFilters((prev) => ({ ...prev, month: monthsData.latest }));
    }
  }, [monthsData, filters.month]);

  // Fetch rising models
  const {
    data: modelsData,
    isLoading: isLoadingModels,
    error,
    refetch,
  } = useQuery<{ models: RisingModel[] }>({
    queryKey: ["/api/models", filters.nation, filters.month],
    queryFn: async () => {
      const params = new URLSearchParams({
        nation: filters.nation,
        month: filters.month,
      });
      const res = await fetch(`/api/models?${params}`, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch models");
      return res.json();
    },
    enabled: !!filters.month,
  });

  // Apply client-side filters
  const filteredModels =
    modelsData?.models.filter((model) => {
      if (model.sales < filters.minSales) return false;
      if (filters.excludeNewEntries && model.prevSales === 0) return false;
      return true;
    }) || [];

  const isLoading = isLoadingMonths || isLoadingModels;
  const availableMonths = monthsData?.months || [];

  const FilterPanel = (
    <Card className="border-0 lg:border shadow-none lg:shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-base">필터 옵션</CardTitle>
      </CardHeader>
      <CardContent>
        <FilterControls
          filters={filters}
          onFiltersChange={setFilters}
          availableMonths={availableMonths}
        />
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background">
      <Header
        showFilterButton
        onFilterToggle={() => setMobileFilterOpen(true)}
      />

      <main className="container mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Filter - Desktop */}
          <aside className="hidden lg:block w-72 flex-shrink-0">
            <div className="sticky top-20">{FilterPanel}</div>
          </aside>

          {/* Mobile Filter Sheet */}
          <Sheet open={mobileFilterOpen} onOpenChange={setMobileFilterOpen}>
            <SheetContent side="left" className="w-80">
              <SheetHeader>
                <SheetTitle>필터 옵션</SheetTitle>
              </SheetHeader>
              <div className="mt-6">
                <FilterControls
                  filters={filters}
                  onFiltersChange={(newFilters) => {
                    setFilters(newFilters);
                    setMobileFilterOpen(false);
                  }}
                  availableMonths={availableMonths}
                />
              </div>
            </SheetContent>
          </Sheet>

          {/* Main Content */}
          <div className="flex-1 space-y-6">
            {/* Stats Summary */}
            {!isLoading && filters.month && (
              <StatsSummary
                models={filteredModels}
                nation={filters.nation}
                month={filters.month}
              />
            )}

            {/* Error State */}
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>데이터 로드 실패</AlertTitle>
                <AlertDescription className="flex items-center gap-2">
                  <span>데이터를 불러오는 중 오류가 발생했습니다.</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => refetch()}
                    data-testid="button-retry"
                  >
                    <RefreshCw className="h-3 w-3 mr-1" />
                    다시 시도
                  </Button>
                </AlertDescription>
              </Alert>
            )}

            {/* Model Cards */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">
                  급상승 모델 TOP 20
                </h2>
                {!isLoading && (
                  <span className="text-sm text-muted-foreground">
                    총 {filteredModels.length}개 모델
                  </span>
                )}
              </div>

              {/* Loading State */}
              {isLoading && (
                <div className="grid gap-3" data-testid="loading-skeleton">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <ModelCardSkeleton key={i} />
                  ))}
                </div>
              )}

              {/* Empty State */}
              {!isLoading && filteredModels.length === 0 && (
                <Card className="border-dashed">
                  <CardContent className="py-12 text-center">
                    <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                      <AlertCircle className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <h3 className="font-medium text-base mb-1">
                      조건에 맞는 모델이 없습니다
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      필터 조건을 조정해 보세요
                    </p>
                  </CardContent>
                </Card>
              )}

              {/* Model List */}
              {!isLoading && filteredModels.length > 0 && (
                <div className="grid gap-3" data-testid="model-list">
                  {filteredModels.slice(0, 20).map((model, index) => (
                    <RisingModelCard
                      key={model.id}
                      model={model}
                      rank={index + 1}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Footer Note */}
            <div className="text-center py-6 border-t">
              <p className="text-xs text-muted-foreground">
                데이터 출처: 다나와 자동차 (KAMA/KAIDA 공식 자료 기반)
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                국산차 실적 갱신: 매월 1일 / 수입차 실적 갱신: 매월 15일경
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
