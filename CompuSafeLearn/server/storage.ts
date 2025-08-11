import { type User, type InsertUser, type LabProgress, type InsertLabProgress, type KnowledgeCheck, type InsertKnowledgeCheck } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User management
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Lab progress tracking
  getLabProgress(userId: string, labType: string): Promise<LabProgress | undefined>;
  getAllLabProgress(userId: string): Promise<LabProgress[]>;
  upsertLabProgress(progress: InsertLabProgress): Promise<LabProgress>;
  
  // Knowledge check tracking
  getKnowledgeChecks(userId: string, labType: string): Promise<KnowledgeCheck[]>;
  createKnowledgeCheck(check: InsertKnowledgeCheck): Promise<KnowledgeCheck>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private labProgress: Map<string, LabProgress>;
  private knowledgeChecks: Map<string, KnowledgeCheck>;

  constructor() {
    this.users = new Map();
    this.labProgress = new Map();
    this.knowledgeChecks = new Map();
    
    // Create a demo user
    const demoUser: User = {
      id: "demo-user-123",
      username: "student",
      email: "student@compusafe.edu",
      createdAt: new Date(),
    };
    this.users.set(demoUser.id, demoUser);
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async getLabProgress(userId: string, labType: string): Promise<LabProgress | undefined> {
    return Array.from(this.labProgress.values()).find(
      progress => progress.userId === userId && progress.labType === labType
    );
  }

  async getAllLabProgress(userId: string): Promise<LabProgress[]> {
    return Array.from(this.labProgress.values()).filter(
      progress => progress.userId === userId
    );
  }

  async upsertLabProgress(insertProgress: InsertLabProgress): Promise<LabProgress> {
    const existing = await this.getLabProgress(insertProgress.userId, insertProgress.labType);
    
    if (existing) {
      const updated: LabProgress = {
        ...existing,
        ...insertProgress,
        lastAccessed: new Date(),
      };
      this.labProgress.set(existing.id, updated);
      return updated;
    } else {
      const id = randomUUID();
      const progress: LabProgress = {
        ...insertProgress,
        id,
        lastAccessed: new Date(),
      };
      this.labProgress.set(id, progress);
      return progress;
    }
  }

  async getKnowledgeChecks(userId: string, labType: string): Promise<KnowledgeCheck[]> {
    return Array.from(this.knowledgeChecks.values()).filter(
      check => check.userId === userId && check.labType === labType
    );
  }

  async createKnowledgeCheck(insertCheck: InsertKnowledgeCheck): Promise<KnowledgeCheck> {
    const id = randomUUID();
    const check: KnowledgeCheck = {
      ...insertCheck,
      id,
      timestamp: new Date(),
    };
    this.knowledgeChecks.set(id, check);
    return check;
  }
}

export const storage = new MemStorage();
