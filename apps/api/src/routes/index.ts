import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { briefingService } from '../services/briefing.service.js';

import authRoutes from './auth.routes.js';
import userRoutes from './user.routes.js';
import portfolioRoutes from './portfolio.routes.js';
import dcaRoutes from './dca.routes.js';
import briefingRoutes from './briefing.routes.js';
import alertsRoutes from './alerts.routes.js';
import reportsRoutes from './reports.routes.js';
import settingsRoutes from './settings.routes.js';

const router = Router();

// Health check
router.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Auth routes (Better Auth handles internally)
router.use(authRoutes);

// Protected API routes
router.use('/api/user', userRoutes);
router.use('/api/portfolio', portfolioRoutes);
router.use('/api/dca', dcaRoutes);
router.use('/api/briefing', briefingRoutes);
router.use('/api/alerts', alertsRoutes);
router.use('/api/reports', reportsRoutes);
router.use('/api/settings', settingsRoutes);

// News & Calendar (separate from briefing for cleaner URLs)
router.get('/api/news', requireAuth, async (req, res, next) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const feed = await briefingService.getNewsFeed(page, limit);
    res.json(feed);
  } catch (error) {
    next(error);
  }
});

router.get('/api/calendar/economic', requireAuth, async (req, res, next) => {
  try {
    const startDate = (req.query.startDate as string) || new Date().toISOString().split('T')[0];
    const endDate = (req.query.endDate as string) || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const events = await briefingService.getEconomicCalendar(startDate, endDate);
    res.json(events);
  } catch (error) {
    next(error);
  }
});

export default router;
