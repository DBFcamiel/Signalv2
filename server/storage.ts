import { Article, ArticleInsert, EmailSubscription } from '../shared/schema.js';

export interface IStorage {
  // Articles
  getArticles(): Promise<Article[]>;
  getArticleById(id: string): Promise<Article | null>;
  createArticle(article: ArticleInsert): Promise<Article>;
  updateArticle(id: string, updates: Partial<ArticleInsert>): Promise<Article | null>;
  deleteArticle(id: string): Promise<boolean>;
  
  // Voting
  voteOnArticle(articleId: string, type: 'up' | 'down'): Promise<Article | null>;
  
  // Email subscriptions
  addEmailSubscription(email: string): Promise<EmailSubscription>;
  getEmailSubscriptions(): Promise<EmailSubscription[]>;
  
  // CSV Import
  importArticlesFromCSV(articles: ArticleInsert[]): Promise<Article[]>;
}

export class MemStorage implements IStorage {
  private articles: Map<string, Article> = new Map();
  private emailSubscriptions: Set<string> = new Set();

  constructor() {
    // Add some sample articles for the newspaper layout
    this.seedData();
  }

  private seedData() {
    const sampleArticles: Article[] = [
      {
        id: '1',
        title: 'City OS: an open protocol for plug-and-play streets',
        excerpt: 'Introducing a universal operating system, enabling seamless integration of diverse urban technologies and infrastructure.',
        category: 'technology',
        importance: 4, // Spans multiple columns like in your reference
        content: 'Full article content about City OS...',
        author: 'Urban Tech Research',
        publishedAt: new Date().toISOString(),
        upvotes: 0,
        downvotes: 0,
      },
      {
        id: '2',
        title: 'New e-scooter model promises improved safety',
        excerpt: 'Enhanced stability and better lighting are among the features of the latest e-scooter prototype.',
        category: 'urban',
        importance: 2,
        content: 'Full article content about e-scooter safety...',
        author: 'Mobility Reporter',
        publishedAt: new Date().toISOString(),
        upvotes: 0,
        downvotes: 0,
      },
      {
        id: '3',
        title: 'Study suggests digital twins boost urban planning',
        excerpt: 'A new report highlights the advantages cities gain from using digital representations of their physical assets.',
        category: 'research',
        importance: 2,
        content: 'Full article content about digital twins...',
        author: 'Research Team',
        publishedAt: new Date().toISOString(),
        upvotes: 0,
        downvotes: 0,
      },
      {
        id: '4',
        title: 'Solar-powered bus stops debut in pilot program',
        excerpt: 'First phase of an initiative to provide shaded waiting areas with renewable energy.',
        category: 'latest-ai',
        importance: 2,
        content: 'Full article content about solar bus stops...',
        author: 'Green Tech News',
        publishedAt: new Date().toISOString(),
        upvotes: 0,
        downvotes: 0,
      },
    ];

    sampleArticles.forEach(article => {
      this.articles.set(article.id, article);
    });
  }

  async getArticles(): Promise<Article[]> {
    return Array.from(this.articles.values());
  }

  async getArticleById(id: string): Promise<Article | null> {
    return this.articles.get(id) || null;
  }

  async createArticle(article: ArticleInsert): Promise<Article> {
    const newArticle: Article = {
      ...article,
      id: Math.random().toString(36).substr(2, 9),
      upvotes: 0,
      downvotes: 0,
    };
    this.articles.set(newArticle.id, newArticle);
    return newArticle;
  }

  async updateArticle(id: string, updates: Partial<ArticleInsert>): Promise<Article | null> {
    const article = this.articles.get(id);
    if (!article) return null;
    
    const updatedArticle = { ...article, ...updates };
    this.articles.set(id, updatedArticle);
    return updatedArticle;
  }

  async deleteArticle(id: string): Promise<boolean> {
    return this.articles.delete(id);
  }

  async voteOnArticle(articleId: string, type: 'up' | 'down'): Promise<Article | null> {
    const article = this.articles.get(articleId);
    if (!article) return null;

    if (type === 'up') {
      article.upvotes++;
    } else {
      article.downvotes++;
    }
    
    this.articles.set(articleId, article);
    return article;
  }

  async addEmailSubscription(email: string): Promise<EmailSubscription> {
    this.emailSubscriptions.add(email);
    return { email };
  }

  async getEmailSubscriptions(): Promise<EmailSubscription[]> {
    return Array.from(this.emailSubscriptions).map(email => ({ email }));
  }

  async importArticlesFromCSV(articles: ArticleInsert[]): Promise<Article[]> {
    const newArticles: Article[] = [];
    
    for (const article of articles) {
      const newArticle = await this.createArticle(article);
      newArticles.push(newArticle);
    }
    
    return newArticles;
  }
}

export const storage = new MemStorage();