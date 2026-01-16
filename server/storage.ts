import type { RisingModel, AvailableMonths } from "@shared/schema";
import { randomUUID } from "crypto";

// Calculate z-score normalization helper
function zScore(value: number, mean: number, stdDev: number): number {
  if (stdDev === 0) return 0;
  return (value - mean) / stdDev;
}

// Calculate rising score based on mom_abs, mom_pct, rank_change
function calculateScore(
  momAbs: number,
  momPct: number,
  rankChange: number,
  stats: { momAbsMean: number; momAbsStd: number; momPctMean: number; momPctStd: number; rankChangeMean: number; rankChangeStd: number }
): number {
  const zMomAbs = zScore(momAbs, stats.momAbsMean, stats.momAbsStd);
  const zMomPct = zScore(momPct, stats.momPctMean, stats.momPctStd);
  const zRankChange = zScore(rankChange, stats.rankChangeMean, stats.rankChangeStd);
  
  // Weighted score: 55% mom_abs + 35% mom_pct + 10% rank_change
  return 0.55 * zMomAbs + 0.35 * zMomPct + 0.10 * zRankChange;
}

// Sample Korean car data - realistic models
const sampleData: {
  domestic: { brandName: string; modelName: string; sales: number; prevSales: number; currentRank: number; prevRank: number }[];
  import: { brandName: string; modelName: string; sales: number; prevSales: number; currentRank: number; prevRank: number }[];
} = {
  domestic: [
    { brandName: "현대", modelName: "그랜저", sales: 12847, prevSales: 9823, currentRank: 1, prevRank: 3 },
    { brandName: "기아", modelName: "쏘렌토", sales: 11234, prevSales: 8456, currentRank: 2, prevRank: 5 },
    { brandName: "현대", modelName: "아반떼", sales: 10567, prevSales: 11234, currentRank: 3, prevRank: 2 },
    { brandName: "기아", modelName: "카니발", sales: 9876, prevSales: 7654, currentRank: 4, prevRank: 7 },
    { brandName: "현대", modelName: "투싼", sales: 9234, prevSales: 8901, currentRank: 5, prevRank: 4 },
    { brandName: "기아", modelName: "K5", sales: 8765, prevSales: 6543, currentRank: 6, prevRank: 9 },
    { brandName: "현대", modelName: "싼타페", sales: 8234, prevSales: 7890, currentRank: 7, prevRank: 6 },
    { brandName: "기아", modelName: "스포티지", sales: 7654, prevSales: 8123, currentRank: 8, prevRank: 8 },
    { brandName: "현대", modelName: "쏘나타", sales: 7123, prevSales: 9567, currentRank: 9, prevRank: 1 },
    { brandName: "제네시스", modelName: "G80", sales: 6789, prevSales: 5432, currentRank: 10, prevRank: 12 },
    { brandName: "기아", modelName: "EV6", sales: 6234, prevSales: 4567, currentRank: 11, prevRank: 15 },
    { brandName: "현대", modelName: "아이오닉 6", sales: 5876, prevSales: 3456, currentRank: 12, prevRank: 18 },
    { brandName: "기아", modelName: "레이", sales: 5432, prevSales: 5678, currentRank: 13, prevRank: 11 },
    { brandName: "현대", modelName: "팰리세이드", sales: 5123, prevSales: 4890, currentRank: 14, prevRank: 13 },
    { brandName: "기아", modelName: "모닝", sales: 4876, prevSales: 5123, currentRank: 15, prevRank: 10 },
    { brandName: "제네시스", modelName: "GV70", sales: 4567, prevSales: 3987, currentRank: 16, prevRank: 16 },
    { brandName: "현대", modelName: "코나", sales: 4234, prevSales: 4456, currentRank: 17, prevRank: 14 },
    { brandName: "기아", modelName: "니로", sales: 3987, prevSales: 2345, currentRank: 18, prevRank: 22 },
    { brandName: "제네시스", modelName: "G90", sales: 3654, prevSales: 3234, currentRank: 19, prevRank: 17 },
    { brandName: "현대", modelName: "스타리아", sales: 3456, prevSales: 0, currentRank: 20, prevRank: 0 },
    { brandName: "기아", modelName: "K8", sales: 3234, prevSales: 2890, currentRank: 21, prevRank: 19 },
    { brandName: "쌍용", modelName: "토레스", sales: 2987, prevSales: 1234, currentRank: 22, prevRank: 28 },
    { brandName: "현대", modelName: "넥쏘", sales: 2654, prevSales: 2456, currentRank: 23, prevRank: 20 },
    { brandName: "기아", modelName: "셀토스", sales: 2456, prevSales: 2678, currentRank: 24, prevRank: 21 },
    { brandName: "쌍용", modelName: "렉스턴", sales: 2234, prevSales: 1987, currentRank: 25, prevRank: 23 },
  ],
  import: [
    { brandName: "메르세데스-벤츠", modelName: "E-Class", sales: 3456, prevSales: 2789, currentRank: 1, prevRank: 2 },
    { brandName: "BMW", modelName: "5시리즈", sales: 3234, prevSales: 3456, currentRank: 2, prevRank: 1 },
    { brandName: "메르세데스-벤츠", modelName: "GLC", sales: 2987, prevSales: 2123, currentRank: 3, prevRank: 5 },
    { brandName: "BMW", modelName: "X3", sales: 2765, prevSales: 2456, currentRank: 4, prevRank: 3 },
    { brandName: "아우디", modelName: "A6", sales: 2543, prevSales: 1876, currentRank: 5, prevRank: 8 },
    { brandName: "폭스바겐", modelName: "티구안", sales: 2321, prevSales: 2234, currentRank: 6, prevRank: 4 },
    { brandName: "렉서스", modelName: "ES", sales: 2109, prevSales: 1654, currentRank: 7, prevRank: 9 },
    { brandName: "테슬라", modelName: "Model Y", sales: 1987, prevSales: 987, currentRank: 8, prevRank: 15 },
    { brandName: "BMW", modelName: "3시리즈", sales: 1876, prevSales: 2012, currentRank: 9, prevRank: 6 },
    { brandName: "메르세데스-벤츠", modelName: "C-Class", sales: 1765, prevSales: 1987, currentRank: 10, prevRank: 7 },
    { brandName: "볼보", modelName: "XC60", sales: 1654, prevSales: 1234, currentRank: 11, prevRank: 13 },
    { brandName: "포르쉐", modelName: "카이엔", sales: 1543, prevSales: 1123, currentRank: 12, prevRank: 14 },
    { brandName: "렉서스", modelName: "RX", sales: 1432, prevSales: 1543, currentRank: 13, prevRank: 10 },
    { brandName: "BMW", modelName: "X5", sales: 1321, prevSales: 1098, currentRank: 14, prevRank: 16 },
    { brandName: "아우디", modelName: "Q5", sales: 1234, prevSales: 1456, currentRank: 15, prevRank: 11 },
    { brandName: "테슬라", modelName: "Model 3", sales: 1123, prevSales: 567, currentRank: 16, prevRank: 22 },
    { brandName: "미니", modelName: "컨트리맨", sales: 1012, prevSales: 876, currentRank: 17, prevRank: 18 },
    { brandName: "랜드로버", modelName: "디펜더", sales: 987, prevSales: 765, currentRank: 18, prevRank: 20 },
    { brandName: "메르세데스-벤츠", modelName: "GLE", sales: 876, prevSales: 1012, currentRank: 19, prevRank: 17 },
    { brandName: "폭스바겐", modelName: "골프", sales: 765, prevSales: 0, currentRank: 20, prevRank: 0 },
  ],
};

// Generate rising models with proper scoring
function generateRisingModels(
  nation: "domestic" | "import",
  month: string
): RisingModel[] {
  const data = sampleData[nation];
  
  // Calculate derived metrics
  const modelsWithMetrics = data.map((item) => {
    const momAbs = item.sales - item.prevSales;
    // Cap mom_pct to avoid explosion for new entries
    const rawMomPct = item.prevSales > 0 ? (momAbs / item.prevSales) * 100 : 500;
    const momPct = Math.min(rawMomPct, 500);
    const rankChange = item.prevRank > 0 ? item.prevRank - item.currentRank : 0;
    
    return {
      ...item,
      momAbs,
      momPct,
      rankChange,
    };
  });
  
  // Filter only rising models (positive mom_abs)
  const risingModels = modelsWithMetrics.filter((m) => m.momAbs > 0);
  
  // Calculate statistics for z-score normalization
  const momAbsValues = risingModels.map((m) => m.momAbs);
  const momPctValues = risingModels.map((m) => m.momPct);
  const rankChangeValues = risingModels.map((m) => m.rankChange);
  
  const mean = (arr: number[]) => arr.reduce((a, b) => a + b, 0) / arr.length;
  const std = (arr: number[], avg: number) => 
    Math.sqrt(arr.reduce((sum, val) => sum + Math.pow(val - avg, 2), 0) / arr.length);
  
  const stats = {
    momAbsMean: mean(momAbsValues),
    momAbsStd: std(momAbsValues, mean(momAbsValues)),
    momPctMean: mean(momPctValues),
    momPctStd: std(momPctValues, mean(momPctValues)),
    rankChangeMean: mean(rankChangeValues),
    rankChangeStd: std(rankChangeValues, mean(rankChangeValues)),
  };
  
  // Calculate scores and create final models
  const scoredModels: RisingModel[] = risingModels.map((item) => ({
    id: randomUUID(),
    modelName: item.modelName,
    brandName: item.brandName,
    nation,
    month,
    sales: item.sales,
    prevSales: item.prevSales,
    momAbs: item.momAbs,
    momPct: item.momPct,
    currentRank: item.currentRank,
    prevRank: item.prevRank,
    rankChange: item.rankChange,
    score: calculateScore(item.momAbs, item.momPct, item.rankChange, stats),
    danawaUrl: `https://auto.danawa.com/auto/?Month=${month}-00&Nation=${nation === "domestic" ? "domestic" : "export"}&Tab=Model&Work=record`,
  }));
  
  // Sort by score descending
  return scoredModels.sort((a, b) => b.score - a.score);
}

export interface IStorage {
  getAvailableMonths(): Promise<AvailableMonths>;
  getRisingModels(nation: "domestic" | "import", month: string): Promise<RisingModel[]>;
}

export class MemStorage implements IStorage {
  private modelsCache: Map<string, RisingModel[]>;

  constructor() {
    this.modelsCache = new Map();
  }

  async getAvailableMonths(): Promise<AvailableMonths> {
    // Generate last 6 months
    const months: string[] = [];
    const now = new Date();
    
    for (let i = 1; i <= 6; i++) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, "0");
      months.push(`${year}-${month}`);
    }
    
    return {
      months,
      latest: months[0],
    };
  }

  async getRisingModels(nation: "domestic" | "import", month: string): Promise<RisingModel[]> {
    const cacheKey = `${nation}-${month}`;
    
    if (!this.modelsCache.has(cacheKey)) {
      const models = generateRisingModels(nation, month);
      this.modelsCache.set(cacheKey, models);
    }
    
    return this.modelsCache.get(cacheKey)!;
  }
}

export const storage = new MemStorage();
