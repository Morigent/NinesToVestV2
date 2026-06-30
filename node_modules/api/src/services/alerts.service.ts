import { db } from '../db/index.js';
import { driftAlerts } from '../db/schema/alerts.js';
import { instruments } from '../db/schema/portfolio.js';
import { eq, and } from 'drizzle-orm';

export class AlertsService {
  /**
   * Get active (non-dismissed) drift alerts with instrument info.
   * Feeds: AlertCard, notification badges
   */
  async getActiveAlerts(userId: string) {
    const alerts = await db
      .select({
        id: driftAlerts.id,
        driftPercent: driftAlerts.driftPercent,
        direction: driftAlerts.direction,
        isRead: driftAlerts.isRead,
        createdAt: driftAlerts.createdAt,
        symbol: instruments.symbol,
        instrumentName: instruments.name,
      })
      .from(driftAlerts)
      .innerJoin(instruments, eq(driftAlerts.instrumentId, instruments.id))
      .where(
        and(eq(driftAlerts.userId, userId), eq(driftAlerts.isDismissed, false))
      );

    return alerts;
  }

  /**
   * Mark an alert as read.
   */
  async markAlertRead(userId: string, alertId: string) {
    const [updated] = await db
      .update(driftAlerts)
      .set({ isRead: true })
      .where(and(eq(driftAlerts.id, alertId), eq(driftAlerts.userId, userId)))
      .returning();

    if (!updated) {
      throw Object.assign(new Error('Alert not found'), { statusCode: 404 });
    }

    return updated;
  }

  /**
   * Dismiss an alert permanently.
   */
  async dismissAlert(userId: string, alertId: string) {
    const [updated] = await db
      .update(driftAlerts)
      .set({ isDismissed: true })
      .where(and(eq(driftAlerts.id, alertId), eq(driftAlerts.userId, userId)))
      .returning();

    if (!updated) {
      throw Object.assign(new Error('Alert not found'), { statusCode: 404 });
    }

    return updated;
  }
}

export const alertsService = new AlertsService();
