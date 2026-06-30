import { db } from '../db/index.js';
import {
  dailyBriefings,
  newsArticles,
  economicEvents,
  personalizedInsights,
} from '../db/schema/briefing.js';
import { eq, desc, gte, lte, and, sql } from 'drizzle-orm';

export class BriefingService {
  /**
   * Get full briefing for a given date.
   * Feeds: DailyBriefing page
   */
  async getBriefingByDate(date: string) {
    const [briefing] = await db
      .select()
      .from(dailyBriefings)
      .where(eq(dailyBriefings.date, date))
      .limit(1);

    return briefing || null;
  }

  /**
   * Get a short teaser of the briefing for the dashboard.
   * Feeds: BriefingCard
   */
  async getBriefingTeaser(date: string) {
    const [briefing] = await db
      .select({
        date: dailyBriefings.date,
        marketSummary: dailyBriefings.marketSummary,
      })
      .from(dailyBriefings)
      .where(eq(dailyBriefings.date, date))
      .limit(1);

    if (!briefing || !briefing.marketSummary) {
      return { date, teaser: null };
    }

    return {
      date: briefing.date,
      teaser:
        briefing.marketSummary.length > 200
          ? briefing.marketSummary.substring(0, 200) + '...'
          : briefing.marketSummary,
    };
  }

  /**
   * Get market summary with index data.
   * Feeds: MarketSummary
   */
  async getMarketSummary(date: string) {
    const [briefing] = await db
      .select()
      .from(dailyBriefings)
      .where(eq(dailyBriefings.date, date))
      .limit(1);

    if (!briefing) return null;

    return {
      date: briefing.date,
      marketSummary: briefing.marketSummary,
      indices: [
        {
          name: 'IHSG',
          value: briefing.ihsgValue ? parseFloat(briefing.ihsgValue) : null,
          changePercent: briefing.ihsgChange ? parseFloat(briefing.ihsgChange) : null,
        },
        {
          name: 'BTC/USD',
          value: briefing.btcUsdValue ? parseFloat(briefing.btcUsdValue) : null,
          changePercent: briefing.btcUsdChange ? parseFloat(briefing.btcUsdChange) : null,
        },
        {
          name: 'USD/IDR',
          value: briefing.usdIdrValue ? parseFloat(briefing.usdIdrValue) : null,
          changePercent: briefing.usdIdrChange ? parseFloat(briefing.usdIdrChange) : null,
        },
      ],
    };
  }

  /**
   * Get personalized AI insights for a user on a given date.
   * Feeds: PersonalizedInsights
   */
  async getPersonalizedInsights(userId: string, date: string) {
    const insights = await db
      .select()
      .from(personalizedInsights)
      .where(and(eq(personalizedInsights.userId, userId), eq(personalizedInsights.date, date)));

    return insights;
  }

  /**
   * Get paginated news feed.
   * Feeds: NewsFeed
   */
  async getNewsFeed(page: number, limit: number) {
    const offset = (page - 1) * limit;

    const articles = await db
      .select()
      .from(newsArticles)
      .orderBy(desc(newsArticles.publishedAt))
      .limit(limit)
      .offset(offset);

    const [{ count }] = await db
      .select({ count: sql<number>`COUNT(*)` })
      .from(newsArticles);

    return {
      data: articles,
      pagination: {
        page,
        limit,
        total: Number(count),
        totalPages: Math.ceil(Number(count) / limit),
      },
    };
  }

  /**
   * Get economic calendar events in a date range.
   * Feeds: EconomicCalendar
   */
  async getEconomicCalendar(startDate: string, endDate: string) {
    const events = await db
      .select()
      .from(economicEvents)
      .where(
        and(
          gte(economicEvents.eventDate, new Date(startDate)),
          lte(economicEvents.eventDate, new Date(endDate))
        )
      )
      .orderBy(economicEvents.eventDate);

    return events;
  }
}

export const briefingService = new BriefingService();
