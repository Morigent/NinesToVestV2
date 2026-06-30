import { pgTable, text, timestamp, uuid, varchar, decimal, date } from 'drizzle-orm/pg-core';
import { users } from './auth.js';

export const instruments = pgTable('instruments', {
  id: uuid('id').primaryKey().defaultRandom(),
  symbol: varchar('symbol', { length: 20 }).notNull().unique(),
  name: varchar('name', { length: 100 }).notNull(),
  type: varchar('type', { length: 20 }).notNull(),
  color: varchar('color', { length: 7 }),
  createdAt: timestamp('created_at').defaultNow(),
});

export const portfolioHoldings = pgTable('portfolio_holdings', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  instrumentId: uuid('instrument_id').notNull().references(() => instruments.id),
  amount: decimal('amount', { precision: 20, scale: 8 }).notNull(),
  avgBuyPrice: decimal('avg_buy_price', { precision: 20, scale: 2 }).notNull(),
  currentValue: decimal('current_value', { precision: 20, scale: 2 }).notNull(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const targetAllocations = pgTable('target_allocations', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  instrumentId: uuid('instrument_id').notNull().references(() => instruments.id),
  percentage: decimal('percentage', { precision: 5, scale: 2 }).notNull(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const portfolioSnapshots = pgTable('portfolio_snapshots', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  totalValue: decimal('total_value', { precision: 20, scale: 2 }).notNull(),
  date: date('date').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});
