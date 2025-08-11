import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const labProgress = pgTable("lab_progress", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  labType: text("lab_type").notNull(), // 'symmetric' | 'asymmetric'
  completionPercentage: integer("completion_percentage").default(0).notNull(),
  completedSteps: jsonb("completed_steps").default([]).notNull(),
  lastAccessed: timestamp("last_accessed").defaultNow().notNull(),
});

export const knowledgeChecks = pgTable("knowledge_checks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  labType: text("lab_type").notNull(),
  questionId: text("question_id").notNull(),
  answer: text("answer").notNull(),
  isCorrect: boolean("is_correct").notNull(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertLabProgressSchema = createInsertSchema(labProgress).omit({
  id: true,
  lastAccessed: true,
});

export const insertKnowledgeCheckSchema = createInsertSchema(knowledgeChecks).omit({
  id: true,
  timestamp: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertLabProgress = z.infer<typeof insertLabProgressSchema>;
export type LabProgress = typeof labProgress.$inferSelect;
export type InsertKnowledgeCheck = z.infer<typeof insertKnowledgeCheckSchema>;
export type KnowledgeCheck = typeof knowledgeChecks.$inferSelect;
