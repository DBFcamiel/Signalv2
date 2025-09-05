import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const articles = pgTable("articles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  category: varchar("category").notNull(),
  importance: integer("importance").notNull().default(1), // 1-4, 4 = major headline
  imageUrl: text("image_url"),
  author: text("author").notNull(),
  publishedAt: timestamp("published_at").notNull().defaultNow(),
  upvotes: integer("upvotes").notNull().default(0),
  downvotes: integer("downvotes").notNull().default(0),
  columnPosition: integer("column_position"),
  rowPosition: integer("row_position"),
  priority: integer("priority").notNull().default(100), // Higher = more prominent, decreases with CSV uploads
  batchId: varchar("batch_id").notNull(), // Track which CSV upload batch this belongs to
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertArticleSchema = createInsertSchema(articles).omit({
  id: true,
  publishedAt: true,
  upvotes: true,
  downvotes: true,
  priority: true,
  batchId: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Article = typeof articles.$inferSelect;
export type InsertArticle = z.infer<typeof insertArticleSchema>;
