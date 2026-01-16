import { TrendingUp, BarChart3, Trophy, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { RisingModel } from "@shared/schema";

interface StatsSummaryProps {
  models: RisingModel[];
  nation: "domestic" | "import";
  month: string;
}

export function StatsSummary({ models, nation, month }: StatsSummaryProps) {
  const totalModels = models.length;
  const totalSales = models.reduce((sum, m) => sum + m.sales, 0);
  const avgGrowth =
    models.length > 0
      ? models.reduce((sum, m) => sum + m.momPct, 0) / models.length
      : 0;
  const topGainer = models[0];

  const formatMonth = (m: string) => {
    const [year, month] = m.split("-");
    return `${year}년 ${parseInt(month)}월`;
  };

  const stats = [
    {
      label: "급상승 모델",
      value: totalModels.toString(),
      unit: "개",
      icon: TrendingUp,
      color: "text-emerald-600 dark:text-emerald-500",
      bgColor: "bg-emerald-100 dark:bg-emerald-900/30",
    },
    {
      label: "총 판매량",
      value: totalSales.toLocaleString("ko-KR"),
      unit: "대",
      icon: BarChart3,
      color: "text-blue-600 dark:text-blue-500",
      bgColor: "bg-blue-100 dark:bg-blue-900/30",
    },
    {
      label: "평균 성장률",
      value: avgGrowth > 0 ? `+${avgGrowth.toFixed(1)}` : avgGrowth.toFixed(1),
      unit: "%",
      icon: Sparkles,
      color: "text-amber-600 dark:text-amber-500",
      bgColor: "bg-amber-100 dark:bg-amber-900/30",
    },
    {
      label: "1위 모델",
      value: topGainer?.modelName || "-",
      unit: "",
      icon: Trophy,
      color: "text-purple-600 dark:text-purple-500",
      bgColor: "bg-purple-100 dark:bg-purple-900/30",
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">
          {formatMonth(month)} {nation === "domestic" ? "국산차" : "수입차"} 현황
        </h2>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {stats.map((stat) => (
          <Card key={stat.label} className="border-0 shadow-sm" data-testid={`card-stat-${stat.label}`}>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-md flex items-center justify-center ${stat.bgColor}`}
                >
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-muted-foreground" data-testid={`text-stat-label-${stat.label}`}>{stat.label}</p>
                  <p className="font-semibold text-base truncate" title={stat.value} data-testid={`text-stat-value-${stat.label}`}>
                    {stat.value}
                    {stat.unit && (
                      <span className="text-sm font-normal text-muted-foreground ml-0.5">
                        {stat.unit}
                      </span>
                    )}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
