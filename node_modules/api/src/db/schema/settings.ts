import { pgTable, text, timestamp, uuid, varchar, decimal, boolean } from 'drizzle-orm/pg-core';
import { users } from './auth.js';

export const userSettings = pgTable('user_settings', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: text('user_id').notNull().unique().references(() => users.id, { onDelete: 'cascade' }),
  riskProfileName: varchar('risk_profile_name', { length: 50 }).default('Moderate'),
  riskProfileDesc: text('risk_profile_desc'),
  volatilityTolerance: varchar('volatility_tolerance', { length: 20 }).default('medium'),
  autoExecution: boolean('auto_execution').default(true),
  defaultFrequency: varchar('default_frequency', { length: 20 }).default('weekly'),
  driftAlertEnabled: boolean('drift_alert_enabled').default(true),
  driftAlertThreshold: decimal('drift_alert_threshold', { precision: 5, scale: 2 }).default('5.00'),
  dcaConfirmations: boolean('dca_confirmations').default(false),
  dailyBriefingEmail: boolean('daily_briefing_email').default(true),
  browserAlerts: boolean('browser_alerts').default(true),
  emailSummary: boolean('email_summary').default(false),
  subscriptionPlan: varchar('subscription_plan', { length: 20 }).default('free'),
  subscriptionStatus: varchar('subscription_status', { length: 20 }).default('active'),
  updatedAt: timestamp('updated_at').defaultNow(),
});
