import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertArticleSchema, insertUserSchema } from "@shared/schema";
import { z } from "zod";
import multer from "multer";
import csv from "csv-parser";
import { Readable } from "stream";
import fs from 'fs';
import path from 'path';

// Ensure uploads directory exists
const uploadsDir = path.join(process.cwd(), 'uploads', 'csv');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Generate placeholder image URLs based on category and title
function generatePlaceholderImageUrl(category: string, title: string): string {
  const categoryImages = {
    technology: 'https://picsum.photos/400/300?random=tech',
    research: 'https://picsum.photos/400/300?random=science',
    urban: 'https://picsum.photos/400/300?random=city',
    'latest-ai': 'https://picsum.photos/400/300?random=ai',
    other: 'https://picsum.photos/400/300?random=architecture'
  };
  
  const seed = title.length + category.length;
  return categoryImages[category.toLowerCase() as keyof typeof categoryImages] || 
         `https://picsum.photos/400/300?random=${seed}`;
}

// Configure multer for file uploads
const upload = multer({ 
  storage: multer.memoryStorage(),
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'text/csv' || file.originalname.endsWith('.csv')) {
      cb(null, true);
    } else {
      cb(new Error('Only CSV files are allowed'));
    }
  }
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Authentication routes
  app.post('/api/auth/login', async (req, res) => {
    try {
      const { email, password } = req.body;
      
      if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
      }

      // For simplicity, treat email as username and do basic validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({ error: 'Invalid email format' });
      }

      // Check if user exists
      let user = await storage.getUserByUsername(email);
      
      if (!user) {
        // Create new user for any valid email
        try {
          user = await storage.createUser({
            username: email,
            password: password // In production, this should be hashed
          });
        } catch (error) {
          console.error('Error creating user:', error);
          return res.status(500).json({ error: 'Failed to create user account' });
        }
      } else {
        // For existing users, just check if password matches
        // In production, you'd hash and compare passwords properly
        if (user.password !== password) {
          return res.status(401).json({ error: 'Invalid credentials' });
        }
      }

      // Simple session simulation (in production, use proper session management)
      res.json({ 
        success: true,
        message: 'Login successful',
        user: {
          id: user.id,
          username: user.username
        }
      });
    } catch (error) {
      console.error('Error during login:', error);
      res.status(500).json({ error: 'Login failed' });
    }
  });

  // Get all articles
  app.get('/api/articles', async (req, res) => {
    try {
      const articles = await storage.getAllArticles();
      res.json(articles);
    } catch (error) {
      console.error('Error fetching articles:', error);
      res.status(500).json({ message: 'Failed to fetch articles' });
    }
  });

  // Get single article
  app.get('/api/articles/:id', async (req, res) => {
    try {
      const article = await storage.getArticle(req.params.id);
      if (!article) {
        return res.status(404).json({ message: 'Article not found' });
      }
      res.json(article);
    } catch (error) {
      console.error('Error fetching article:', error);
      res.status(500).json({ message: 'Failed to fetch article' });
    }
  });

  // Create article
  app.post('/api/articles', async (req, res) => {
    try {
      const validatedData = insertArticleSchema.parse(req.body);
      const article = await storage.createArticle(validatedData);
      res.status(201).json(article);
    } catch (error) {
      console.error('Error creating article:', error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: 'Validation error', errors: error.errors });
      }
      res.status(500).json({ message: 'Failed to create article' });
    }
  });

  // Vote on article
  app.post('/api/articles/:id/vote', async (req, res) => {
    try {
      const { type } = req.body;
      if (!['up', 'down'].includes(type)) {
        return res.status(400).json({ message: 'Invalid vote type' });
      }

      const article = await storage.voteOnArticle(req.params.id, type);
      if (!article) {
        return res.status(404).json({ message: 'Article not found' });
      }
      
      res.json(article);
    } catch (error) {
      console.error('Error voting on article:', error);
      res.status(500).json({ message: 'Failed to vote on article' });
    }
  });

  // Follow subscription endpoint
  app.post('/api/follow', async (req, res) => {
    try {
      const { name, email } = req.body;
      
      if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required' });
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({ error: 'Invalid email format' });
      }

      // Store the subscription (for now, just log it - in production you'd save to database)
      console.log('New follow subscription:', { name, email, timestamp: new Date() });
      
      res.json({ 
        message: 'Successfully subscribed to UrbanTech Insight Platform',
        subscriber: { name, email }
      });
    } catch (error) {
      console.error('Error processing follow subscription:', error);
      res.status(500).json({ error: 'Failed to process subscription' });
    }
  });

  // Import articles from CSV
  app.post('/api/import-csv', upload.single('csvFile'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: 'No CSV file uploaded' });
      }

      // Save the uploaded CSV file with timestamp
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const filename = `articles_import_${timestamp}.csv`;
      const filepath = path.join(uploadsDir, filename);
      
      fs.writeFileSync(filepath, req.file.buffer);
      console.log(`CSV file saved: ${filepath}`);

      const csvData = req.file.buffer.toString('utf-8');
      const articles: any[] = [];
      
      // Parse CSV data
      const stream = Readable.from([csvData]);
      
      stream
        .pipe(csv())
        .on('data', (data) => {
          try {
            
            const article = {
              title: data.title || 'Untitled Article',
              excerpt: data.excerpt || 'No excerpt available',
              content: data.content || 'No content available',
              category: data.category || 'technology',
              importance: parseInt(data.importance) || 1,
              imageUrl: (data.imageUrl && data.imageUrl !== '(no public image available)') 
                ? data.imageUrl 
                : (data.image_url && data.image_url !== '(no public image available)')
                ? data.image_url 
                : generatePlaceholderImageUrl(data.category || 'technology', data.title || 'Article'),
              author: data.author || 'Unknown Author',
              columnPosition: parseInt(data.columnPosition) || null,
              rowPosition: parseInt(data.rowPosition) || null,
            };
            
            
            // Validate the article data
            insertArticleSchema.parse(article);
            articles.push(article);
          } catch (error) {
            console.error('Invalid article data:', error);
          }
        })
        .on('end', async () => {
          try {
            const importedArticles = await storage.importArticlesFromCSV(articles);
            res.json({ 
              message: `Successfully imported ${importedArticles.length} articles from ${filename}`,
              articles: importedArticles,
              savedFile: filename
            });
          } catch (error) {
            console.error('Error importing articles:', error);
            res.status(500).json({ message: 'Failed to import articles' });
          }
        })
        .on('error', (error) => {
          console.error('CSV parsing error:', error);
          res.status(500).json({ message: 'Failed to parse CSV file' });
        });

    } catch (error) {
      console.error('Error processing CSV upload:', error);
      res.status(500).json({ message: 'Failed to process CSV file' });
    }
  });

  // List saved CSV files
  app.get('/api/saved-csvs', async (req, res) => {
    try {
      const files = fs.readdirSync(uploadsDir)
        .filter(file => file.endsWith('.csv'))
        .map(file => {
          const filepath = path.join(uploadsDir, file);
          const stats = fs.statSync(filepath);
          return {
            filename: file,
            uploadDate: stats.birthtime,
            size: stats.size
          };
        })
        .sort((a, b) => new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime());
        
      res.json({ files });
    } catch (error) {
      console.error('Error listing CSV files:', error);
      res.status(500).json({ message: 'Failed to list saved CSV files' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
