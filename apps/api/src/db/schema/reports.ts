import { pgTable, text, timestamp, uuid, varchar, integer } from 'drizzle-orm/pg-core';
import { users } from './auth.js';

export const monthlyReports = pgTable('monthly_reports', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  title: varchar('title', { length: 200 }).notNull(),
  month: integer('month').notNull(),
  year: integer('year').notNull(),
  content: text('content'),
  status: varchar('status', { length: 20 }).default('available'),
  createdAt: timestamp('created_at').defaultNow(),
});
