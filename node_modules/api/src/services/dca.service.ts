import { db } from '../db/index.js';
import {
  dcaSchedules,
  dcaAllocations,
  dcaExecutions,
  fundingSources,
} from '../db/schema/dca.js';
import { instruments } from '../db/schema/portfolio.js';
import { eq, and, desc, asc, sql } from 'drizzle-orm';

export class DcaService {
  /**
   * Get all active DCA schedules with their allocations.
   * Feeds: ActiveScheduleCard
   */
  async getActiveSchedules(userId: string) {
    const schedules = await db
      .select()
      .from(dcaSchedules)
      .where(and(eq(dcaSchedules.userId, userId), eq(dcaSchedules.status, 'active')))
      .orderBy(asc(dcaSchedules.nextExecutionAt));

    // Fetch allocations for each schedule
    const result = await Promise.all(
      schedules.map(async (schedule) => {
        const allocs = await db
          .select({
            id: dcaAllocations.id,
            instrumentId: dcaAllocations.instrumentId,
            percentage: dcaAllocations.percentage,
            symbol: instruments.symbol,
            name: instruments.name,
          })
          .from(dcaAllocations)
          .innerJoin(instruments, eq(dcaAllocations.instrumentId, instruments.id))
          .where(eq(dcaAllocations.scheduleId, schedule.id));

        return { ...schedule, allocations: allocs };
      })
    );

    return result;
  }

  /**
   * Get a single schedule by ID with allocations.
   * Feeds: Schedule detail view
   */
  async getScheduleById(userId: string, scheduleId: string) {
    const [schedule] = await db
      .select()
      .from(dcaSchedules)
      .where(and(eq(dcaSchedules.id, scheduleId), eq(dcaSchedules.userId, userId)))
      .limit(1);

    if (!schedule) {
      throw Object.assign(new Error('Schedule not found'), { statusCode: 404 });
    }

    const allocs = await db
      .select({
        id: dcaAllocations.id,
        instrumentId: dcaAllocations.instrumentId,
        percentage: dcaAllocations.percentage,
        symbol: instruments.symbol,
        name: instruments.name,
      })
      .from(dcaAllocations)
      .innerJoin(instruments, eq(dcaAllocations.instrumentId, instruments.id))
      .where(eq(dcaAllocations.scheduleId, schedule.id));

    return { ...schedule, allocations: allocs };
  }

  /**
   * Create a new DCA schedule with allocations.
   */
  async createSchedule(
    userId: string,
    data: {
      name: string;
      totalAmount: number;
      frequency: string;
      dayOfWeek?: number;
      dayOfMonth?: number;
      fundingSourceId?: string;
      allocations: { instrumentId: string; percentage: number }[];
    }
  ) {
    return await db.transaction(async (tx) => {
      const nextExecution = this.calculateNextExecution(data.frequency, data.dayOfWeek, data.dayOfMonth);

      const [schedule] = await tx
        .insert(dcaSchedules)
        .values({
          userId,
          name: data.name,
          totalAmount: data.totalAmount.toString(),
          frequency: data.frequency,
          dayOfWeek: data.dayOfWeek,
          dayOfMonth: data.dayOfMonth,
          nextExecutionAt: nextExecution,
          fundingSourceId: data.fundingSourceId,
        })
        .returning();

      if (data.allocations.length > 0) {
        await tx.insert(dcaAllocations).values(
          data.allocations.map((a) => ({
            scheduleId: schedule.id,
            instrumentId: a.instrumentId,
            percentage: a.percentage.toString(),
          }))
        );
      }

      return schedule;
    });
  }

  /**
   * Update schedule fields.
   */
  async updateSchedule(userId: string, scheduleId: string, data: Record<string, unknown>) {
    const [updated] = await db
      .update(dcaSchedules)
      .set({ ...data, updatedAt: new Date() } as any)
      .where(and(eq(dcaSchedules.id, scheduleId), eq(dcaSchedules.userId, userId)))
      .returning();

    if (!updated) {
      throw Object.assign(new Error('Schedule not found'), { statusCode: 404 });
    }

    return updated;
  }

  /**
   * Pause a schedule.
   */
  async pauseSchedule(userId: string, scheduleId: string) {
    return this.updateSchedule(userId, scheduleId, { status: 'paused' });
  }

  /**
   * Resume a paused schedule.
   */
  async resumeSchedule(userId: string, scheduleId: string) {
    return this.updateSchedule(userId, scheduleId, { status: 'active' });
  }

  /**
   * Get the next upcoming DCA execution.
   * Feeds: DcaCard (dashboard widget)
   */
  async getNextExecution(userId: string) {
    const [schedule] = await db
      .select({
        id: dcaSchedules.id,
        name: dcaSchedules.name,
        nextExecutionAt: dcaSchedules.nextExecutionAt,
        totalAmount: dcaSchedules.totalAmount,
      })
      .from(dcaSchedules)
      .where(and(eq(dcaSchedules.userId, userId), eq(dcaSchedules.status, 'active')))
      .orderBy(asc(dcaSchedules.nextExecutionAt))
      .limit(1);

    if (!schedule) {
      return null;
    }

    // Get first allocation instrument for display
    const [alloc] = await db
      .select({ symbol: instruments.symbol })
      .from(dcaAllocations)
      .innerJoin(instruments, eq(dcaAllocations.instrumentId, instruments.id))
      .where(eq(dcaAllocations.scheduleId, schedule.id))
      .limit(1);

    const now = new Date();
    const diffMs = schedule.nextExecutionAt.getTime() - now.getTime();
    const daysUntil = Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));

    return {
      ...schedule,
      instrumentSymbol: alloc?.symbol || null,
      daysUntilExecution: daysUntil,
    };
  }

  /**
   * Get a simulated execution preview for an instrument.
   * Feeds: ExecutionPreview
   */
  async getExecutionPreview(userId: string, instrumentId: string) {
    // Get the latest execution for this instrument as a reference
    const [latest] = await db
      .select()
      .from(dcaExecutions)
      .where(
        and(eq(dcaExecutions.userId, userId), eq(dcaExecutions.instrumentId, instrumentId))
      )
      .orderBy(desc(dcaExecutions.executedAt))
      .limit(1);

    const [instrument] = await db
      .select()
      .from(instruments)
      .where(eq(instruments.id, instrumentId))
      .limit(1);

    return {
      instrument: instrument || null,
      lastExecution: latest || null,
      status: 'waiting_for_market',
    };
  }

  /**
   * Get paginated execution history.
   * Feeds: HistoryTimeline
   */
  async getExecutionHistory(userId: string, page: number, limit: number) {
    const offset = (page - 1) * limit;

    const executions = await db
      .select({
        id: dcaExecutions.id,
        status: dcaExecutions.status,
        price: dcaExecutions.price,
        amount: dcaExecutions.amount,
        totalValue: dcaExecutions.totalValue,
        executedAt: dcaExecutions.executedAt,
        symbol: instruments.symbol,
        instrumentName: instruments.name,
      })
      .from(dcaExecutions)
      .innerJoin(instruments, eq(dcaExecutions.instrumentId, instruments.id))
      .where(eq(dcaExecutions.userId, userId))
      .orderBy(desc(dcaExecutions.executedAt))
      .limit(limit)
      .offset(offset);

    const [{ count }] = await db
      .select({ count: sql<number>`COUNT(*)` })
      .from(dcaExecutions)
      .where(eq(dcaExecutions.userId, userId));

    return {
      data: executions,
      pagination: {
        page,
        limit,
        total: Number(count),
        totalPages: Math.ceil(Number(count) / limit),
      },
    };
  }

  /**
   * Calculate the next execution date based on frequency.
   */
  private calculateNextExecution(frequency: string, dayOfWeek?: number, dayOfMonth?: number): Date {
    const now = new Date();

    switch (frequency) {
      case 'daily':
        return new Date(now.getTime() + 24 * 60 * 60 * 1000);

      case 'weekly': {
        const target = dayOfWeek ?? 1; // Default Monday
        const current = now.getDay();
        const daysUntil = (target - current + 7) % 7 || 7;
        const next = new Date(now);
        next.setDate(now.getDate() + daysUntil);
        next.setHours(9, 0, 0, 0);
        return next;
      }

      case 'monthly': {
        const targetDay = dayOfMonth ?? 1;
        const next = new Date(now.getFullYear(), now.getMonth() + 1, targetDay, 9, 0, 0);
        return next;
      }

      default:
        return new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    }
  }
}

export const dcaService = new DcaService();
