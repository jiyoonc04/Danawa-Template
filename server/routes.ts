import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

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
      const nation = req.query.nation as "domestic" | "import";
      const month = req.query.month as string;

      if (!nation || !["domestic", "import"].includes(nation)) {
        return res.status(400).json({ error: "Invalid nation parameter" });
      }

      if (!month || !/^\d{4}-\d{2}$/.test(month)) {
        return res.status(400).json({ error: "Invalid month parameter" });
      }

      const models = await storage.getRisingModels(nation, month);
      res.json({ models });
    } catch (error) {
      console.error("Error fetching models:", error);
      res.status(500).json({ error: "Failed to fetch rising models" });
    }
  });

  return httpServer;
}
