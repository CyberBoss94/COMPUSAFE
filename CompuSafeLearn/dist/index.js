// server/index.ts
import express2 from "express";

// server/routes.ts
import { createServer } from "http";

// server/storage.ts
import { randomUUID } from "crypto";
var MemStorage = class {
  users;
  labProgress;
  knowledgeChecks;
  constructor() {
    this.users = /* @__PURE__ */ new Map();
    this.labProgress = /* @__PURE__ */ new Map();
    this.knowledgeChecks = /* @__PURE__ */ new Map();
    const demoUser = {
      id: "demo-user-123",
      username: "student",
      email: "student@compusafe.edu",
      createdAt: /* @__PURE__ */ new Date()
    };
    this.users.set(demoUser.id, demoUser);
  }
  async getUser(id) {
    return this.users.get(id);
  }
  async getUserByUsername(username) {
    return Array.from(this.users.values()).find((user) => user.username === username);
  }
  async getUserByEmail(email) {
    return Array.from(this.users.values()).find((user) => user.email === email);
  }
  async createUser(insertUser) {
    const id = randomUUID();
    const user = {
      ...insertUser,
      id,
      createdAt: /* @__PURE__ */ new Date()
    };
    this.users.set(id, user);
    return user;
  }
  async getLabProgress(userId, labType) {
    return Array.from(this.labProgress.values()).find(
      (progress) => progress.userId === userId && progress.labType === labType
    );
  }
  async getAllLabProgress(userId) {
    return Array.from(this.labProgress.values()).filter(
      (progress) => progress.userId === userId
    );
  }
  async upsertLabProgress(insertProgress) {
    const existing = await this.getLabProgress(insertProgress.userId, insertProgress.labType);
    if (existing) {
      const updated = {
        ...existing,
        ...insertProgress,
        lastAccessed: /* @__PURE__ */ new Date()
      };
      this.labProgress.set(existing.id, updated);
      return updated;
    } else {
      const id = randomUUID();
      const progress = {
        ...insertProgress,
        id,
        lastAccessed: /* @__PURE__ */ new Date()
      };
      this.labProgress.set(id, progress);
      return progress;
    }
  }
  async getKnowledgeChecks(userId, labType) {
    return Array.from(this.knowledgeChecks.values()).filter(
      (check) => check.userId === userId && check.labType === labType
    );
  }
  async createKnowledgeCheck(insertCheck) {
    const id = randomUUID();
    const check = {
      ...insertCheck,
      id,
      timestamp: /* @__PURE__ */ new Date()
    };
    this.knowledgeChecks.set(id, check);
    return check;
  }
};
var storage = new MemStorage();

// shared/schema.ts
import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
var users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull()
});
var labProgress = pgTable("lab_progress", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  labType: text("lab_type").notNull(),
  // 'symmetric' | 'asymmetric'
  completionPercentage: integer("completion_percentage").default(0).notNull(),
  completedSteps: jsonb("completed_steps").default([]).notNull(),
  lastAccessed: timestamp("last_accessed").defaultNow().notNull()
});
var knowledgeChecks = pgTable("knowledge_checks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  labType: text("lab_type").notNull(),
  questionId: text("question_id").notNull(),
  answer: text("answer").notNull(),
  isCorrect: boolean("is_correct").notNull(),
  timestamp: timestamp("timestamp").defaultNow().notNull()
});
var insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true
});
var insertLabProgressSchema = createInsertSchema(labProgress).omit({
  id: true,
  lastAccessed: true
});
var insertKnowledgeCheckSchema = createInsertSchema(knowledgeChecks).omit({
  id: true,
  timestamp: true
});

// server/routes.ts
async function registerRoutes(app2) {
  const DEMO_USER_ID = "demo-user-123";
  app2.get("/api/progress", async (req, res) => {
    try {
      const progress = await storage.getAllLabProgress(DEMO_USER_ID);
      res.json(progress);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch progress" });
    }
  });
  app2.get("/api/progress/:labType", async (req, res) => {
    try {
      const { labType } = req.params;
      const progress = await storage.getLabProgress(DEMO_USER_ID, labType);
      res.json(progress || { userId: DEMO_USER_ID, labType, completionPercentage: 0, completedSteps: [] });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch lab progress" });
    }
  });
  app2.post("/api/progress", async (req, res) => {
    try {
      const progressData = insertLabProgressSchema.parse({
        ...req.body,
        userId: DEMO_USER_ID
      });
      const progress = await storage.upsertLabProgress(progressData);
      res.json(progress);
    } catch (error) {
      res.status(400).json({ message: "Invalid progress data" });
    }
  });
  app2.get("/api/knowledge-checks/:labType", async (req, res) => {
    try {
      const { labType } = req.params;
      const checks = await storage.getKnowledgeChecks(DEMO_USER_ID, labType);
      res.json(checks);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch knowledge checks" });
    }
  });
  app2.post("/api/knowledge-checks", async (req, res) => {
    try {
      const checkData = insertKnowledgeCheckSchema.parse({
        ...req.body,
        userId: DEMO_USER_ID
      });
      const check = await storage.createKnowledgeCheck(checkData);
      res.json(check);
    } catch (error) {
      res.status(400).json({ message: "Invalid knowledge check data" });
    }
  });
  app2.get("/api/user", async (req, res) => {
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
  const httpServer = createServer(app2);
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs from "fs";
import path2 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"]
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path2.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path2.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path2.resolve(distPath, "index.html"));
  });
}

// server/index.ts
var app = express2();
app.use(express2.json());
app.use(express2.urlencoded({ extended: false }));
app.use((req, res, next) => {
  const start = Date.now();
  const path3 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path3.startsWith("/api")) {
      let logLine = `${req.method} ${path3} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  const server = await registerRoutes(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const port = parseInt(process.env.PORT || "5000", 10);
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true
  }, () => {
    log(`serving on port ${port}`);
  });
})();
