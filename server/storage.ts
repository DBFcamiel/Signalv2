import { type User, type InsertUser, type Article, type InsertArticle } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Article operations
  getAllArticles(): Promise<Article[]>;
  getArticle(id: string): Promise<Article | undefined>;
  createArticle(article: InsertArticle): Promise<Article>;
  updateArticle(id: string, updates: Partial<Article>): Promise<Article | undefined>;
  deleteArticle(id: string): Promise<boolean>;
  voteOnArticle(id: string, type: 'up' | 'down'): Promise<Article | undefined>;
  importArticlesFromCSV(articles: InsertArticle[]): Promise<Article[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private articles: Map<string, Article>;

  constructor() {
    this.users = new Map();
    this.articles = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllArticles(): Promise<Article[]> {
    return Array.from(this.articles.values()).sort((a, b) => {
      // Sort by priority first (higher = more prominent)
      if (b.priority !== a.priority) {
        return b.priority - a.priority;
      }
      // Then by importance
      if (b.importance !== a.importance) {
        return b.importance - a.importance;
      }
      // Finally by publish date (newer first)
      return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
    });
  }

  async getArticle(id: string): Promise<Article | undefined> {
    return this.articles.get(id);
  }

  async createArticle(article: InsertArticle, batchId?: string, priority?: number): Promise<Article> {
    const id = randomUUID();
    const fullArticle: Article = {
      ...article,
      id,
      importance: article.importance ?? 1,
      imageUrl: article.imageUrl ?? null,
      columnPosition: article.columnPosition ?? null,
      rowPosition: article.rowPosition ?? null,
      publishedAt: new Date(),
      upvotes: 0,
      downvotes: 0,
      priority: priority ?? 100,
      batchId: batchId ?? randomUUID(),
    };
    this.articles.set(id, fullArticle);
    return fullArticle;
  }

  async updateArticle(id: string, updates: Partial<Article>): Promise<Article | undefined> {
    const article = this.articles.get(id);
    if (!article) return undefined;
    
    const updatedArticle = { ...article, ...updates };
    this.articles.set(id, updatedArticle);
    return updatedArticle;
  }

  async deleteArticle(id: string): Promise<boolean> {
    return this.articles.delete(id);
  }

  async voteOnArticle(id: string, type: 'up' | 'down'): Promise<Article | undefined> {
    const article = this.articles.get(id);
    if (!article) return undefined;

    const updates = type === 'up' 
      ? { upvotes: article.upvotes + 1 }
      : { downvotes: article.downvotes + 1 };
    
    return this.updateArticle(id, updates);
  }

  async importArticlesFromCSV(articles: InsertArticle[]): Promise<Article[]> {
    const importedArticles: Article[] = [];
    
    // Lower priority of existing articles by 10 points
    const existingArticles = Array.from(this.articles.entries());
    for (const [id, existingArticle] of existingArticles) {
      const newPriority = Math.max(10, existingArticle.priority - 10);
      this.articles.set(id, { ...existingArticle, priority: newPriority });
    }
    
    // Import new articles with high priority (100)
    const batchId = randomUUID();
    const currentTime = Date.now();
    
    for (let index = 0; index < articles.length; index++) {
      const article = articles[index];
      // Slight priority variation based on importance and position in CSV
      const basePriority = 100;
      const importancePriority = (article.importance ?? 1) * 5;
      const positionPriority = Math.max(0, 10 - (index * 0.1)); // Earlier articles get slight boost
      const finalPriority = Math.round(basePriority + importancePriority + positionPriority);
      
      const imported = await this.createArticle(article, batchId, finalPriority);
      importedArticles.push(imported);
    }
    
    return importedArticles;
  }
}

export const storage = new MemStorage();
