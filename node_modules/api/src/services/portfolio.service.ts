import { db } from '../db/index.js';
import { portfolioHoldings, instruments, targetAllocations, portfolioSnapshots } from '../db/schema/portfolio.js';
import { eq, desc, sql, and } from 'drizzle-orm';

export class PortfolioService {
  /**
   * Get portfolio summary: total value, change %, and sparkline data.
   * Feeds: HeroCard
   */
  async getSummary(userId: string) {
    // Get current total value from holdings
    const holdingsResult = await db
      .select({ total: sql<string>`COALESCE(SUM(${portfolioHoldings.currentValue}), 0)` })
      .from(portfolioHoldings)
      .where(eq(portfolioHoldings.userId, userId));

    const totalValue = parseFloat(holdingsResult[0]?.total || '0');

    // Get historical snapshots for sparkline
    const snapshots = await db
      .select({ totalValue: portfolioSnapshots.totalValue, date: portfolioSnapshots.date })
      .from(portfolioSnapshots)
      .where(eq(portfolioSnapshots.userId, userId))
      .orderBy(desc(portfolioSnapshots.date))
      .limit(30);

    const historicalValues = snapshots.reverse().map((s) => parseFloat(s.totalValue));

    // Calculate change % from oldest to newest snapshot
    let changePercent = 0;
    if (historicalValues.length >= 2) {
      const oldest = historicalValues[0];
      const newest = historicalValues[historicalValues.length - 1];
      changePercent = oldest > 0 ? ((newest - oldest) / oldest) * 100 : 0;
    }

    return {
      totalValue,
      changePercent: Math.round(changePercent * 100) / 100,
      historicalValues,
    };
  }

  /**
   * Get actual vs target allocation per instrument.
   * Feeds: AllocationSection (doughnut chart)
   */
  async getAllocations(userId: string) {
    // Get holdings with instrument info
    const holdings = await db
      .select({
        symbol: instruments.symbol,
        name: instruments.name,
        color: instruments.color,
        currentValue: portfolioHoldings.currentValue,
      })
      .from(portfolioHoldings)
      .innerJoin(instruments, eq(portfolioHoldings.instrumentId, instruments.id))
      .where(eq(portfolioHoldings.userId, userId));

    // Get target allocations
    const targets = await db
      .select({
        instrumentId: targetAllocations.instrumentId,
        percentage: targetAllocations.percentage,
        symbol: instruments.symbol,
      })
      .from(targetAllocations)
      .innerJoin(instruments, eq(targetAllocations.instrumentId, instruments.id))
      .where(eq(targetAllocations.userId, userId));

    const totalValue = holdings.reduce((sum, h) => sum + parseFloat(h.currentValue), 0);
    const targetMap = new Map(targets.map((t) => [t.symbol, parseFloat(t.percentage)]));

    return holdings.map((h) => {
      const value = parseFloat(h.currentValue);
      const actualPercent = totalValue > 0 ? (value / totalValue) * 100 : 0;
      return {
        symbol: h.symbol,
        name: h.name,
        color: h.color,
        actualPercent: Math.round(actualPercent * 100) / 100,
        targetPercent: targetMap.get(h.symbol) || 0,
        value,
      };
    });
  }

  /**
   * Get instrument breakdown with drift calculation.
   * Feeds: InstrumentTable
   */
  async getInstrumentBreakdown(userId: string) {
    const allocations = await this.getAllocations(userId);

    return allocations.map((a) => ({
      ...a,
      driftPercent: Math.round((a.actualPercent - a.targetPercent) * 100) / 100,
      hasAlert: Math.abs(a.actualPercent - a.targetPercent) > 5,
    }));
  }

  /**
   * Get performance history for chart data.
   * Feeds: PerformanceSection (multi-line chart)
   */
  async getPerformanceHistory(userId: string, _period: string) {
    const snapshots = await db
      .select()
      .from(portfolioSnapshots)
      .where(eq(portfolioSnapshots.userId, userId))
      .orderBy(desc(portfolioSnapshots.date))
      .limit(30);

    return snapshots.reverse();
  }

  /**
   * Update target allocations (delete + insert in transaction).
   * Feeds: "Ubah Target Alokasi" button
   */
  async updateTargetAllocations(
    userId: string,
    allocations: { instrumentId: string; percentage: number }[]
  ) {
    await db.transaction(async (tx) => {
      // Delete existing allocations
      await tx
        .delete(targetAllocations)
        .where(eq(targetAllocations.userId, userId));

      // Insert new allocations
      if (allocations.length > 0) {
        await tx.insert(targetAllocations).values(
          allocations.map((a) => ({
            userId,
            instrumentId: a.instrumentId,
            percentage: a.percentage.toString(),
          }))
        );
      }
    });
  }

  /**
   * Get instruments with drift above threshold.
   * Feeds: AlertCard
   */
  async getDriftStatus(userId: string) {
    const breakdown = await this.getInstrumentBreakdown(userId);
    return breakdown.filter((i) => i.hasAlert);
  }
}

export const portfolioService = new PortfolioService();
