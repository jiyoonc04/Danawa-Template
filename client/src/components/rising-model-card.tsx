import { TrendingUp, TrendingDown, ExternalLink, Medal } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { RisingModel } from "@shared/schema";

interface RisingModelCardProps {
  model: RisingModel;
  rank: number;
}

export function RisingModelCard({ model, rank }: RisingModelCardProps) {
  const formatNumber = (num: number) => {
    return new Intl.NumberFormat("ko-KR").format(num);
  };

  const formatPercent = (num: number) => {
    const sign = num > 0 ? "+" : "";
    return `${sign}${num.toFixed(1)}%`;
  };

  const getRankBadgeColor = (rank: number) => {
    if (rank === 1) return "bg-amber-500 dark:bg-amber-600 text-white";
    if (rank === 2) return "bg-slate-400 dark:bg-slate-500 text-white";
    if (rank === 3) return "bg-amber-700 dark:bg-amber-800 text-white";
    return "bg-muted text-muted-foreground";
  };

  const isNewEntry = model.prevSales === 0;

  return (
    <Card 
      className="hover-elevate active-elevate-2 transition-all duration-200"
      data-testid={`card-model-${model.id}`}
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          {/* Rank Badge */}
          <div className="flex-shrink-0">
            <div
              className={`w-10 h-10 rounded-md flex items-center justify-center font-bold text-sm ${getRankBadgeColor(rank)}`}
            >
              {rank <= 3 ? (
                <Medal className="h-5 w-5" />
              ) : (
                rank
              )}
            </div>
          </div>

          {/* Model Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs text-muted-foreground font-medium" data-testid={`text-brand-${model.id}`}>
                {model.brandName}
              </span>
              {isNewEntry && (
                <Badge variant="secondary" className="text-xs px-1.5 py-0" data-testid={`badge-new-${model.id}`}>
                  신규
                </Badge>
              )}
            </div>
            <h3 className="font-semibold text-base truncate mt-0.5" title={model.modelName} data-testid={`text-model-name-${model.id}`}>
              {model.modelName}
            </h3>

            {/* Sales Stats */}
            <div className="mt-3 grid grid-cols-3 gap-2">
              {/* Sales Volume */}
              <div className="space-y-0.5">
                <p className="text-xs text-muted-foreground">판매량</p>
                <p className="font-semibold text-sm tabular-nums" data-testid={`text-sales-${model.id}`}>
                  {formatNumber(model.sales)}대
                </p>
              </div>

              {/* MoM Change */}
              <div className="space-y-0.5">
                <p className="text-xs text-muted-foreground">전월대비</p>
                <div className="flex items-center gap-1">
                  {model.momAbs > 0 ? (
                    <TrendingUp className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-500" />
                  ) : model.momAbs < 0 ? (
                    <TrendingDown className="h-3.5 w-3.5 text-red-600 dark:text-red-500" />
                  ) : null}
                  <span
                    className={`font-semibold text-sm tabular-nums ${
                      model.momAbs > 0
                        ? "text-emerald-600 dark:text-emerald-500"
                        : model.momAbs < 0
                        ? "text-red-600 dark:text-red-500"
                        : ""
                    }`}
                    data-testid={`text-mom-abs-${model.id}`}
                  >
                    {model.momAbs > 0 ? "+" : ""}
                    {formatNumber(model.momAbs)}
                  </span>
                </div>
              </div>

              {/* Percentage Change */}
              <div className="space-y-0.5">
                <p className="text-xs text-muted-foreground">증감률</p>
                <p
                  className={`font-semibold text-sm tabular-nums ${
                    model.momPct > 0
                      ? "text-emerald-600 dark:text-emerald-500"
                      : model.momPct < 0
                      ? "text-red-600 dark:text-red-500"
                      : ""
                  }`}
                  data-testid={`text-mom-pct-${model.id}`}
                >
                  {formatPercent(model.momPct)}
                </p>
              </div>
            </div>

            {/* Rank Change */}
            {model.rankChange !== 0 && !isNewEntry && (
              <div className="mt-2 flex items-center gap-1.5">
                <span className="text-xs text-muted-foreground">순위</span>
                <Badge
                  variant="outline"
                  className={`text-xs px-1.5 py-0 ${
                    model.rankChange > 0
                      ? "border-emerald-500 text-emerald-600 dark:text-emerald-500"
                      : "border-red-500 text-red-600 dark:text-red-500"
                  }`}
                >
                  {model.rankChange > 0 ? "▲" : "▼"} {Math.abs(model.rankChange)}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  ({model.prevRank}위 → {model.currentRank}위)
                </span>
              </div>
            )}
          </div>

          {/* External Link */}
          <Button
            variant="ghost"
            size="icon"
            asChild
            className="flex-shrink-0"
            data-testid={`button-danawa-link-${model.id}`}
          >
            <a
              href={model.danawaUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="다나와 원문 보기"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
