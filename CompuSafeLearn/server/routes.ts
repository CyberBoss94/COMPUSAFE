import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLabProgressSchema, insertKnowledgeCheckSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  const DEMO_USER_ID = "demo-user-123"; // For demo purposes

  // Get user progress
  app.get("/api/progress", async (req, res) => {
    try {
      const progress = await storage.getAllLabProgress(DEMO_USER_ID);
      res.json(progress);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch progress" });
    }
  });

  // Get specific lab progress
  app.get("/api/progress/:labType", async (req, res) => {
    try {
      const { labType } = req.params;
      const progress = await storage.getLabProgress(DEMO_USER_ID, labType);
      res.json(progress || { userId: DEMO_USER_ID, labType, completionPercentage: 0, completedSteps: [] });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch lab progress" });
    }
  });

  // Update lab progress
  app.post("/api/progress", async (req, res) => {
    try {
      const progressData = insertLabProgressSchema.parse({
        ...req.body,
        userId: DEMO_USER_ID,
      });
      const progress = await storage.upsertLabProgress(progressData);
      res.json(progress);
    } catch (error) {
      res.status(400).json({ message: "Invalid progress data" });
    }
  });

  // Get knowledge check results
  app.get("/api/knowledge-checks/:labType", async (req, res) => {
    try {
      const { labType } = req.params;
      const checks = await storage.getKnowledgeChecks(DEMO_USER_ID, labType);
      res.json(checks);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch knowledge checks" });
    }
  });

  // Submit knowledge check
  app.post("/api/knowledge-checks", async (req, res) => {
    try {
      const checkData = insertKnowledgeCheckSchema.parse({
        ...req.body,
        userId: DEMO_USER_ID,
      });
      const check = await storage.createKnowledgeCheck(checkData);
      res.json(check);
    } catch (error) {
      res.status(400).json({ message: "Invalid knowledge check data" });
    }
  });

  // Get user info
  app.get("/api/user", async (req, res) => {
    try {
      const user = await storage.getUser(DEMO_USER_ID);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user info" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
