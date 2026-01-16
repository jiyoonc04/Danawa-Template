import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { storage } from "./storage";

// Query parameter validation schemas
const getModelsQuerySchema = z.object({
  nation: z.enum(["domestic", "import"]),
  month: z.string().regex(/^\d{4}-\d{2}$/, "Invalid month format"),
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Get available months
  app.get("/api/months", async (req, res) => {
    try {
      const months = await storage.getAvailableMonths();
      res.json(months);
    } catch (error) {
      console.error("Error fetching months:", error);
      res.status(500).json({ error: "Failed to fetch available months" });
    }
  });

  // Get rising models by nation and month
  app.get("/api/models", async (req, res) => {
    try {
      const parseResult = getModelsQuerySchema.safeParse(req.query);
      
      if (!parseResult.success) {
        return res.status(400).json({ 
          error: "Invalid query parameters",
          details: parseResult.error.flatten().fieldErrors 
        });
      }

      const { nation, month } = parseResult.data;
      const models = await storage.getRisingModels(nation, month);
      res.json({ models });
    } catch (error) {
      console.error("Error fetching models:", error);
      res.status(500).json({ error: "Failed to fetch rising models" });
    }
  });

  return httpServer;
}
