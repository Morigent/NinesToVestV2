import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { briefingService } from '../services/briefing.service.js';

const router = Router();

// GET /api/briefing/teaser/today — Briefing teaser for dashboard (BriefingCard)
router.get('/teaser/today', requireAuth, async (req, res, next) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const teaser = await briefingService.getBriefingTeaser(today);
    res.json(teaser);
  } catch (error) {
    next(error);
  }
});

// GET /api/briefing/:date — Full briefing for a date (DailyBriefing page)
router.get('/:date', requireAuth, async (req, res, next) => {
  try {
    const briefing = await briefingService.getBriefingByDate(req.params.date as string);
    res.json(briefing);
  } catch (error) {
    next(error);
  }
});

// GET /api/briefing/:date/market — Market summary (MarketSummary)
router.get('/:date/market', requireAuth, async (req, res, next) => {
  try {
    const market = await briefingService.getMarketSummary(req.params.date as string);
    res.json(market);
  } catch (error) {
    next(error);
  }
});

// GET /api/briefing/:date/insights — Personalized insights (PersonalizedInsights)
router.get('/:date/insights', requireAuth, async (req, res, next) => {
  try {
    const insights = await briefingService.getPersonalizedInsights(req.user!.id, req.params.date as string);
    res.json(insights);
  } catch (error) {
    next(error);
  }
});

export default router;
