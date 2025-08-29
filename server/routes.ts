import { Router } from 'express';
import { storage } from './storage.js';
import { ArticleInsertSchema, VoteSchema, EmailSubscriptionSchema } from '../shared/schema.js';
import multer from 'multer';
import csv from 'csv-parser';
import { Readable } from 'stream';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

// Get all articles
router.get('/api/articles', async (req, res) => {
  try {
    const articles = await storage.getArticles();
    res.json(articles);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch articles' });
  }
});

// Get single article
router.get('/api/articles/:id', async (req, res) => {
  try {
    const article = await storage.getArticleById(req.params.id);
    if (!article) {
      return res.status(404).json({ error: 'Article not found' });
    }
    res.json(article);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch article' });
  }
});

// Create new article
router.post('/api/articles', async (req, res) => {
  try {
    const validatedData = ArticleInsertSchema.parse(req.body);
    const article = await storage.createArticle(validatedData);
    res.status(201).json(article);
  } catch (error) {
    res.status(400).json({ error: 'Invalid article data' });
  }
});

// Vote on article
router.post('/api/articles/:id/vote', async (req, res) => {
  try {
    const { type } = VoteSchema.parse({ ...req.body, articleId: req.params.id });
    const article = await storage.voteOnArticle(req.params.id, type);
    if (!article) {
      return res.status(404).json({ error: 'Article not found' });
    }
    res.json(article);
  } catch (error) {
    res.status(400).json({ error: 'Invalid vote data' });
  }
});

// Email subscription
router.post('/api/subscribe', async (req, res) => {
  try {
    const { email } = EmailSubscriptionSchema.parse(req.body);
    const subscription = await storage.addEmailSubscription(email);
    res.status(201).json(subscription);
  } catch (error) {
    res.status(400).json({ error: 'Invalid email address' });
  }
});

// CSV upload and import
router.post('/api/import-csv', upload.single('csvFile'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No CSV file provided' });
    }

    const csvData: any[] = [];
    const stream = Readable.from(req.file.buffer.toString());
    
    await new Promise((resolve, reject) => {
      stream
        .pipe(csv())
        .on('data', (data) => csvData.push(data))
        .on('end', resolve)
        .on('error', reject);
    });

    // Transform CSV data to articles
    const articles = csvData.map(row => ({
      title: row.title || '',
      excerpt: row.excerpt || '',
      category: row.category || 'technology',
      importance: parseInt(row.importance) || 1,
      imageUrl: row.imageUrl || '',
      content: row.content || '',
      author: row.author || '',
      publishedAt: row.publishedAt || new Date().toISOString(),
    }));

    const validatedArticles = articles.map(article => ArticleInsertSchema.parse(article));
    const importedArticles = await storage.importArticlesFromCSV(validatedArticles);
    
    res.status(201).json({ imported: importedArticles.length, articles: importedArticles });
  } catch (error) {
    res.status(500).json({ error: 'Failed to import CSV' });
  }
});

export default router;