import { db } from '../db/index.js';
import { monthlyReports } from '../db/schema/reports.js';
import { eq, and, desc, sql } from 'drizzle-orm';

export class ReportsService {
  /**
   * Get the most recent monthly report.
   * Feeds: ReportCard (dashboard)
   */
  async getLatestReport(userId: string) {
    const [report] = await db
      .select()
      .from(monthlyReports)
      .where(eq(monthlyReports.userId, userId))
      .orderBy(desc(monthlyReports.year), desc(monthlyReports.month))
      .limit(1);

    return report || null;
  }

  /**
   * Get a single report by ID.
   */
  async getReportById(userId: string, reportId: string) {
    const [report] = await db
      .select()
      .from(monthlyReports)
      .where(and(eq(monthlyReports.id, reportId), eq(monthlyReports.userId, userId)))
      .limit(1);

    if (!report) {
      throw Object.assign(new Error('Report not found'), { statusCode: 404 });
    }

    return report;
  }

  /**
   * List all reports (paginated).
   */
  async listReports(userId: string, page: number, limit: number) {
    const offset = (page - 1) * limit;

    const reports = await db
      .select()
      .from(monthlyReports)
      .where(eq(monthlyReports.userId, userId))
      .orderBy(desc(monthlyReports.year), desc(monthlyReports.month))
      .limit(limit)
      .offset(offset);

    const [{ count }] = await db
      .select({ count: sql<number>`COUNT(*)` })
      .from(monthlyReports)
      .where(eq(monthlyReports.userId, userId));

    return {
      data: reports,
      pagination: {
        page,
        limit,
        total: Number(count),
        totalPages: Math.ceil(Number(count) / limit),
      },
    };
  }
}

export const reportsService = new ReportsService();
