import { pgTable, text, timestamp, uuid, varchar, decimal, boolean } from 'drizzle-orm/pg-core';
import { users } from './auth.js';
import { instruments } from './portfolio.js';

export const driftAlerts = pgTable('drift_alerts', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  instrumentId: uuid('instrument_id').notNull().references(() => instruments.id),
  driftPercent: decimal('drift_percent', { precision: 5, scale: 2 }).notNull(),
  direction: varchar('direction', { length: 10 }).notNull(),
  isRead: boolean('is_read').default(false),
  isDismissed: boolean('is_dismissed').default(false),
  createdAt: timestamp('created_at').defaultNow(),
});
