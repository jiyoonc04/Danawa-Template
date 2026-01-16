import { Gauge, Filter } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  onFilterToggle?: () => void;
  showFilterButton?: boolean;
}

export function Header({ onFilterToggle, showFilterButton = false }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="container mx-auto px-4 h-14 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5" data-testid="header-logo">
          <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
            <Gauge className="h-4.5 w-4.5 text-primary-foreground" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-base leading-tight" data-testid="text-app-title">급상승 레이더</span>
            <span className="text-xs text-muted-foreground leading-tight hidden sm:block" data-testid="text-app-subtitle">
              다나와 자동차 판매실적 분석
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {showFilterButton && (
            <Button
              variant="outline"
              size="sm"
              onClick={onFilterToggle}
              className="lg:hidden"
              data-testid="button-filter-mobile"
            >
              <Filter className="h-4 w-4 mr-2" />
              필터
            </Button>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
