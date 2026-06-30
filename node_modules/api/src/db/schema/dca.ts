import { pgTable, text, timestamp, uuid, varchar, decimal, boolean, integer } from 'drizzle-orm/pg-core';
import { users } from './auth.js';
import { instruments } from './portfolio.js';

export const fundingSources = pgTable('funding_sources', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  name: varchar('name', { length: 100 }).notNull(),
  type: varchar('type', { length: 20 }).notNull(),
  lastFour: varchar('last_four', { length: 4 }).notNull(),
  isDefault: boolean('is_default').default(false),
  createdAt: timestamp('created_at').defaultNow(),
});

export const dcaSchedules = pgTable('dca_schedules', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  name: varchar('name', { length: 100 }).notNull(),
  status: varchar('status', { length: 20 }).notNull().default('active'),
  totalAmount: decimal('total_amount', { precision: 20, scale: 2 }).notNull(),
  frequency: varchar('frequency', { length: 20 }).notNull(),
  dayOfWeek: integer('day_of_week'),
  dayOfMonth: integer('day_of_month'),
  nextExecutionAt: timestamp('next_execution_at').notNull(),
  fundingSourceId: uuid('funding_source_id').references(() => fundingSources.id),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const dcaAllocations = pgTable('dca_allocations', {
  id: uuid('id').primaryKey().defaultRandom(),
  scheduleId: uuid('schedule_id').notNull().references(() => dcaSchedules.id, { onDelete: 'cascade' }),
  instrumentId: uuid('instrument_id').notNull().references(() => instruments.id),
  percentage: decimal('percentage', { precision: 5, scale: 2 }).notNull(),
});

export const dcaExecutions = pgTable('dca_executions', {
  id: uuid('id').primaryKey().defaultRandom(),
  scheduleId: uuid('schedule_id').notNull().references(() => dcaSchedules.id),
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  instrumentId: uuid('instrument_id').notNull().references(() => instruments.id),
  status: varchar('status', { length: 20 }).notNull(),
  price: decimal('price', { precision: 20, scale: 2 }).notNull(),
  amount: decimal('amount', { precision: 20, scale: 8 }).notNull(),
  totalValue: decimal('total_value', { precision: 20, scale: 2 }).notNull(),
  executedAt: timestamp('executed_at').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});
