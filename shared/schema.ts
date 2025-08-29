import { z } from 'zod';

export const ArticleSchema = z.object({
  id: z.string(),
  title: z.string(),
  excerpt: z.string(),
  category: z.enum(['technology', 'urban', 'research', 'latest-ai', 'memes', 'dbf']),
  importance: z.number().min(1).max(4), // 1-4, where 4 spans most columns
  imageUrl: z.string().optional(),
  content: z.string(),
  author: z.string().optional(),
  publishedAt: z.string(),
  upvotes: z.number().default(0),
  downvotes: z.number().default(0),
});

export const ArticleInsertSchema = z.object({
  title: z.string().min(1, "Title is required"),
  excerpt: z.string().min(1, "Excerpt is required"),
  category: z.enum(['technology', 'urban', 'research', 'latest-ai', 'memes', 'dbf']),
  importance: z.number().min(1).max(4),
  imageUrl: z.string().optional(),
  content: z.string().min(1, "Content is required"),
  author: z.string().optional(),
  publishedAt: z.string(),
});

export const VoteSchema = z.object({
  articleId: z.string(),
  type: z.enum(['up', 'down']),
});

export const EmailSubscriptionSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

export type Article = z.infer<typeof ArticleSchema>;
export type ArticleInsert = z.infer<typeof ArticleInsertSchema>;
export type Vote = z.infer<typeof VoteSchema>;
export type EmailSubscription = z.infer<typeof EmailSubscriptionSchema>;