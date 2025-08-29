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
    
    // Initialize with some lorem ipsum articles
    this.initializeLoremArticles();
  }

  private initializeLoremArticles() {
    const loremArticles: InsertArticle[] = [
      {
        title: "Smart Cities Revolution: How IoT Networks Are Reshaping Urban Infrastructure",
        excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        category: "technology",
        importance: 4,
        author: "Tech Reporter",
        columnPosition: 1,
        rowPosition: 1,
      },
      {
        title: "Green Building Standards Set New Sustainability Benchmarks",
        excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Research shows significant improvement in energy efficiency.",
        content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        category: "urban",
        importance: 2,
        author: "Urban Correspondent",
        columnPosition: 5,
        rowPosition: 1,
      },
      {
        title: "AI-Driven Traffic Management Systems Reduce Congestion by 35%",
        excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Revolutionary AI implementation shows promising results.",
        content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        category: "latest-ai",
        importance: 3,
        author: "AI Research Team",
        columnPosition: 1,
        rowPosition: 3,
      },
    ];

    loremArticles.forEach(article => {
      const id = randomUUID();
      const fullArticle: Article = {
        ...article,
        id,
        publishedAt: new Date().toISOString(),
        upvotes: Math.floor(Math.random() * 200) + 50,
        downvotes: Math.floor(Math.random() * 20) + 1,
      };
      this.articles.set(id, fullArticle);
    });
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
    return Array.from(this.articles.values()).sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  }

  async getArticle(id: string): Promise<Article | undefined> {
    return this.articles.get(id);
  }

  async createArticle(article: InsertArticle): Promise<Article> {
    const id = randomUUID();
    const fullArticle: Article = {
      ...article,
      id,
      publishedAt: new Date().toISOString(),
      upvotes: 0,
      downvotes: 0,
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
    
    for (const article of articles) {
      const imported = await this.createArticle(article);
      importedArticles.push(imported);
    }
    
    return importedArticles;
  }
}

export const storage = new MemStorage();
