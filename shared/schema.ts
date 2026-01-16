import { z } from "zod";

// Rising model data from Danawa sales records
export const risingModelSchema = z.object({
  id: z.string(),
  modelName: z.string(),
  brandName: z.string(),
  nation: z.enum(["domestic", "import"]),
  month: z.string(), // YYYY-MM format
  sales: z.number(),
  prevSales: z.number(),
  momAbs: z.number(), // Month-over-month absolute change
  momPct: z.number(), // Month-over-month percentage change
  currentRank: z.number(),
  prevRank: z.number(),
  rankChange: z.number(), // Positive = moved up
  score: z.number(), // Composite rising score
  danawaUrl: z.string(),
});

export type RisingModel = z.infer<typeof risingModelSchema>;

export const filterOptionsSchema = z.object({
  nation: z.enum(["domestic", "import"]),
  month: z.string(),
  minSales: z.number(),
  excludeNewEntries: z.boolean(),
});

export type FilterOptions = z.infer<typeof filterOptionsSchema>;

// Available months for selection
export const availableMonthsSchema = z.object({
  months: z.array(z.string()),
  latest: z.string(),
});

export type AvailableMonths = z.infer<typeof availableMonthsSchema>;
