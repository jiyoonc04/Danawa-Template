import express, { Router, Request, Response } from "express";
import serverless from "serverless-http";

const api = express();

api.use(express.json());
api.use(express.urlencoded({ extended: false }));

const router = Router();

const sampleData = {
  domesticModels: [
    { id: 1, brandName: "현대", modelName: "그랜저", sales: 8500, prevSales: 6200, rank: 1, prevRank: 3, momAbs: 2300, momPct: 37.1, rankChange: 2, isNewEntry: false, score: 92.5 },
    { id: 2, brandName: "기아", modelName: "K8", sales: 7200, prevSales: 5100, rank: 2, prevRank: 5, momAbs: 2100, momPct: 41.2, rankChange: 3, isNewEntry: false, score: 88.3 },
    { id: 3, brandName: "현대", modelName: "아반떼", sales: 6800, prevSales: 5500, rank: 3, prevRank: 4, momAbs: 1300, momPct: 23.6, rankChange: 1, isNewEntry: false, score: 75.2 },
    { id: 4, brandName: "기아", modelName: "쏘렌토", sales: 6500, prevSales: 4800, rank: 4, prevRank: 7, momAbs: 1700, momPct: 35.4, rankChange: 3, isNewEntry: false, score: 82.1 },
    { id: 5, brandName: "현대", modelName: "투싼", sales: 6200, prevSales: 5000, rank: 5, prevRank: 6, momAbs: 1200, momPct: 24.0, rankChange: 1, isNewEntry: false, score: 68.9 },
    { id: 6, brandName: "기아", modelName: "셀토스", sales: 5800, prevSales: 4200, rank: 6, prevRank: 9, momAbs: 1600, momPct: 38.1, rankChange: 3, isNewEntry: false, score: 78.4 },
    { id: 7, brandName: "현대", modelName: "싼타페", sales: 5500, prevSales: 4500, rank: 7, prevRank: 8, momAbs: 1000, momPct: 22.2, rankChange: 1, isNewEntry: false, score: 62.3 },
    { id: 8, brandName: "제네시스", modelName: "G80", sales: 4200, prevSales: 2800, rank: 8, prevRank: 12, momAbs: 1400, momPct: 50.0, rankChange: 4, isNewEntry: false, score: 85.6 },
    { id: 9, brandName: "기아", modelName: "니로", sales: 3800, prevSales: 0, rank: 9, prevRank: 0, momAbs: 3800, momPct: 500, rankChange: 0, isNewEntry: true, score: 95.2 },
    { id: 10, brandName: "현대", modelName: "코나", sales: 3500, prevSales: 2600, rank: 10, prevRank: 14, momAbs: 900, momPct: 34.6, rankChange: 4, isNewEntry: false, score: 71.8 },
    { id: 11, brandName: "기아", modelName: "스포티지", sales: 5100, prevSales: 4300, rank: 11, prevRank: 10, momAbs: 800, momPct: 18.6, rankChange: -1, isNewEntry: false, score: 55.2 },
    { id: 12, brandName: "현대", modelName: "팰리세이드", sales: 4800, prevSales: 3900, rank: 12, prevRank: 11, momAbs: 900, momPct: 23.1, rankChange: -1, isNewEntry: false, score: 58.7 },
    { id: 13, brandName: "제네시스", modelName: "GV70", sales: 3200, prevSales: 2200, rank: 13, prevRank: 16, momAbs: 1000, momPct: 45.5, rankChange: 3, isNewEntry: false, score: 76.4 },
    { id: 14, brandName: "쌍용", modelName: "토레스", sales: 2800, prevSales: 0, rank: 14, prevRank: 0, momAbs: 2800, momPct: 500, rankChange: 0, isNewEntry: true, score: 89.1 },
    { id: 15, brandName: "현대", modelName: "스타리아", sales: 2500, prevSales: 1800, rank: 15, prevRank: 18, momAbs: 700, momPct: 38.9, rankChange: 3, isNewEntry: false, score: 65.3 },
    { id: 16, brandName: "기아", modelName: "카니발", sales: 4500, prevSales: 4000, rank: 16, prevRank: 13, momAbs: 500, momPct: 12.5, rankChange: -3, isNewEntry: false, score: 42.1 },
    { id: 17, brandName: "제네시스", modelName: "GV80", sales: 2200, prevSales: 1500, rank: 17, prevRank: 20, momAbs: 700, momPct: 46.7, rankChange: 3, isNewEntry: false, score: 72.8 },
    { id: 18, brandName: "현대", modelName: "아이오닉6", sales: 1800, prevSales: 0, rank: 18, prevRank: 0, momAbs: 1800, momPct: 500, rankChange: 0, isNewEntry: true, score: 82.4 },
    { id: 19, brandName: "기아", modelName: "EV6", sales: 1600, prevSales: 1100, rank: 19, prevRank: 22, momAbs: 500, momPct: 45.5, rankChange: 3, isNewEntry: false, score: 68.2 },
    { id: 20, brandName: "현대", modelName: "넥쏘", sales: 1200, prevSales: 800, rank: 20, prevRank: 25, momAbs: 400, momPct: 50.0, rankChange: 5, isNewEntry: false, score: 69.5 },
  ],
  importModels: [
    { id: 101, brandName: "메르세데스-벤츠", modelName: "E-클래스", sales: 3200, prevSales: 2100, rank: 1, prevRank: 3, momAbs: 1100, momPct: 52.4, rankChange: 2, isNewEntry: false, score: 91.2 },
    { id: 102, brandName: "BMW", modelName: "5시리즈", sales: 2800, prevSales: 1900, rank: 2, prevRank: 4, momAbs: 900, momPct: 47.4, rankChange: 2, isNewEntry: false, score: 86.5 },
    { id: 103, brandName: "테슬라", modelName: "모델 Y", sales: 2500, prevSales: 0, rank: 3, prevRank: 0, momAbs: 2500, momPct: 500, rankChange: 0, isNewEntry: true, score: 95.8 },
    { id: 104, brandName: "아우디", modelName: "A6", sales: 2200, prevSales: 1600, rank: 4, prevRank: 6, momAbs: 600, momPct: 37.5, rankChange: 2, isNewEntry: false, score: 78.3 },
    { id: 105, brandName: "렉서스", modelName: "ES", sales: 1800, prevSales: 1200, rank: 5, prevRank: 8, momAbs: 600, momPct: 50.0, rankChange: 3, isNewEntry: false, score: 82.1 },
    { id: 106, brandName: "볼보", modelName: "XC60", sales: 1600, prevSales: 1100, rank: 6, prevRank: 9, momAbs: 500, momPct: 45.5, rankChange: 3, isNewEntry: false, score: 76.8 },
    { id: 107, brandName: "BMW", modelName: "X5", sales: 1500, prevSales: 1000, rank: 7, prevRank: 10, momAbs: 500, momPct: 50.0, rankChange: 3, isNewEntry: false, score: 75.2 },
    { id: 108, brandName: "포르쉐", modelName: "카이엔", sales: 1200, prevSales: 700, rank: 8, prevRank: 14, momAbs: 500, momPct: 71.4, rankChange: 6, isNewEntry: false, score: 88.9 },
    { id: 109, brandName: "메르세데스-벤츠", modelName: "GLE", sales: 1100, prevSales: 800, rank: 9, prevRank: 11, momAbs: 300, momPct: 37.5, rankChange: 2, isNewEntry: false, score: 68.4 },
    { id: 110, brandName: "폭스바겐", modelName: "티구안", sales: 950, prevSales: 600, rank: 10, prevRank: 15, momAbs: 350, momPct: 58.3, rankChange: 5, isNewEntry: false, score: 79.6 },
    { id: 111, brandName: "테슬라", modelName: "모델 3", sales: 900, prevSales: 650, rank: 11, prevRank: 12, momAbs: 250, momPct: 38.5, rankChange: 1, isNewEntry: false, score: 62.3 },
    { id: 112, brandName: "아우디", modelName: "Q5", sales: 850, prevSales: 550, rank: 12, prevRank: 16, momAbs: 300, momPct: 54.5, rankChange: 4, isNewEntry: false, score: 74.1 },
    { id: 113, brandName: "렉서스", modelName: "RX", sales: 800, prevSales: 500, rank: 13, prevRank: 17, momAbs: 300, momPct: 60.0, rankChange: 4, isNewEntry: false, score: 76.8 },
    { id: 114, brandName: "볼보", modelName: "XC90", sales: 750, prevSales: 450, rank: 14, prevRank: 19, momAbs: 300, momPct: 66.7, rankChange: 5, isNewEntry: false, score: 79.2 },
    { id: 115, brandName: "BMW", modelName: "3시리즈", sales: 700, prevSales: 500, rank: 15, prevRank: 18, momAbs: 200, momPct: 40.0, rankChange: 3, isNewEntry: false, score: 65.4 },
    { id: 116, brandName: "미니", modelName: "쿠퍼", sales: 650, prevSales: 0, rank: 16, prevRank: 0, momAbs: 650, momPct: 500, rankChange: 0, isNewEntry: true, score: 72.1 },
    { id: 117, brandName: "재규어", modelName: "F-페이스", sales: 550, prevSales: 350, rank: 17, prevRank: 21, momAbs: 200, momPct: 57.1, rankChange: 4, isNewEntry: false, score: 68.9 },
    { id: 118, brandName: "랜드로버", modelName: "디펜더", sales: 500, prevSales: 300, rank: 18, prevRank: 23, momAbs: 200, momPct: 66.7, rankChange: 5, isNewEntry: false, score: 71.5 },
    { id: 119, brandName: "포르쉐", modelName: "마칸", sales: 480, prevSales: 280, rank: 19, prevRank: 24, momAbs: 200, momPct: 71.4, rankChange: 5, isNewEntry: false, score: 73.2 },
    { id: 120, brandName: "벤틀리", modelName: "벤테이가", sales: 120, prevSales: 0, rank: 20, prevRank: 0, momAbs: 120, momPct: 500, rankChange: 0, isNewEntry: true, score: 58.4 },
  ],
  months: [
    { value: "2024-06", label: "2024년 6월" },
    { value: "2024-05", label: "2024년 5월" },
    { value: "2024-04", label: "2024년 4월" },
    { value: "2024-03", label: "2024년 3월" },
    { value: "2024-02", label: "2024년 2월" },
    { value: "2024-01", label: "2024년 1월" },
  ],
};

router.get("/months", (_req: Request, res: Response) => {
  res.json({
    months: sampleData.months,
    latestMonth: sampleData.months[0].value,
  });
});

router.get("/models", (req: Request, res: Response) => {
  const nation = req.query.nation as string;
  const month = req.query.month as string;

  if (!nation || !["domestic", "import"].includes(nation)) {
    return res.status(400).json({ error: "Invalid nation parameter" });
  }

  if (!month || !/^\d{4}-\d{2}$/.test(month)) {
    return res.status(400).json({ error: "Invalid month parameter" });
  }

  const models = nation === "domestic" 
    ? sampleData.domesticModels 
    : sampleData.importModels;

  res.json({ models });
});

api.use("/api", router);

export const handler = serverless(api);
