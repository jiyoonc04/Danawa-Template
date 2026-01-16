import { Car, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { FilterOptions } from "@shared/schema";

interface FilterControlsProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
  availableMonths: string[];
}

export function FilterControls({
  filters,
  onFiltersChange,
  availableMonths,
}: FilterControlsProps) {
  const formatMonth = (month: string) => {
    const [year, m] = month.split("-");
    return `${year}년 ${parseInt(m)}월`;
  };

  return (
    <div className="space-y-6">
      {/* Month Selector */}
      <div className="space-y-2">
        <Label className="text-sm font-medium" data-testid="label-month">기준 월</Label>
        <Select
          value={filters.month}
          onValueChange={(value) =>
            onFiltersChange({ ...filters, month: value })
          }
        >
          <SelectTrigger 
            className="w-full"
            data-testid="select-month"
          >
            <SelectValue placeholder="월 선택" />
          </SelectTrigger>
          <SelectContent>
            {availableMonths.map((month) => (
              <SelectItem key={month} value={month}>
                {formatMonth(month)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Nation Toggle */}
      <div className="space-y-2">
        <Label className="text-sm font-medium" data-testid="label-nation">차량 구분</Label>
        <div className="flex gap-2">
          <Button
            variant={filters.nation === "domestic" ? "default" : "outline"}
            size="sm"
            className="flex-1"
            onClick={() =>
              onFiltersChange({ ...filters, nation: "domestic" })
            }
            data-testid="button-nation-domestic"
          >
            <Car className="h-4 w-4 mr-2" />
            국산차
          </Button>
          <Button
            variant={filters.nation === "import" ? "default" : "outline"}
            size="sm"
            className="flex-1"
            onClick={() =>
              onFiltersChange({ ...filters, nation: "import" })
            }
            data-testid="button-nation-import"
          >
            <Truck className="h-4 w-4 mr-2" />
            수입차
          </Button>
        </div>
      </div>

      {/* Minimum Sales Slider */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-medium" data-testid="label-min-sales">최소 판매량</Label>
          <span className="text-sm text-muted-foreground tabular-nums">
            {filters.minSales.toLocaleString("ko-KR")}대 이상
          </span>
        </div>
        <Slider
          value={[filters.minSales]}
          onValueChange={([value]) =>
            onFiltersChange({ ...filters, minSales: value })
          }
          min={0}
          max={1000}
          step={50}
          className="w-full"
          data-testid="slider-min-sales"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>0</span>
          <span>1,000대</span>
        </div>
      </div>

      {/* Exclude New Entries Toggle */}
      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <Label className="text-sm font-medium" data-testid="label-exclude-new">신규 진입 제외</Label>
          <p className="text-xs text-muted-foreground" data-testid="text-exclude-new-desc">
            전월 판매 기록이 없는 모델 제외
          </p>
        </div>
        <Switch
          checked={filters.excludeNewEntries}
          onCheckedChange={(checked) =>
            onFiltersChange({ ...filters, excludeNewEntries: checked })
          }
          data-testid="switch-exclude-new"
        />
      </div>
    </div>
  );
}
