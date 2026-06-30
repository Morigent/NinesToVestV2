import { pgTable, text, timestamp, uuid, varchar, decimal, date } from 'drizzle-orm/pg-core';
import { users } from './auth.js';

export const dailyBriefings = pgTable('daily_briefings', {
  id: uuid('id').primaryKey().defaultRandom(),
  date: date('date').notNull().unique(),
  marketSummary: text('market_summary'),
  ihsgValue: decimal('ihsg_value', { precision: 10, scale: 2 }),
  ihsgChange: decimal('ihsg_change', { precision: 5, scale: 2 }),
  btcUsdValue: decimal('btc_usd_value', { precision: 12, scale: 2 }),
  btcUsdChange: decimal('btc_usd_change', { precision: 5, scale: 2 }),
  usdIdrValue: decimal('usd_idr_value', { precision: 10, scale: 2 }),
  usdIdrChange: decimal('usd_idr_change', { precision: 5, scale: 2 }),
  createdAt: timestamp('created_at').defaultNow(),
});

export const newsArticles = pgTable('news_articles', {
  id: uuid('id').primaryKey().defaultRandom(),
  title: varchar('title', { length: 300 }).notNull(),
  summary: text('summary').notNull(),
  category: varchar('category', { length: 50 }).notNull(),
  imageUrl: text('image_url'),
  sourceUrl: text('source_url'),
  publishedAt: timestamp('published_at').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const economicEvents = pgTable('economic_events', {
  id: uuid('id').primaryKey().defaultRandom(),
  title: varchar('title', { length: 200 }).notNull(),
  description: text('description'),
  eventDate: timestamp('event_date').notNull(),
  timezone: varchar('timezone', { length: 20 }).default('WIB'),
  importance: varchar('importance', { length: 20 }).default('medium'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const personalizedInsights = pgTable('personalized_insights', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  title: varchar('title', { length: 200 }).notNull(),
  description: text('description').notNull(),
  instrumentSymbol: varchar('instrument_symbol', { length: 20 }),
  portfolioImpact: text('portfolio_impact'),
  date: date('date').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});
