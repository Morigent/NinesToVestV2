import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { portfolioService } from '../services/portfolio.service.js';
import { z } from 'zod';

const router = Router();

// GET /api/portfolio/summary — Total value + sparkline data (HeroCard)
router.get('/summary', requireAuth, async (req, res, next) => {
  try {
    const summary = await portfolioService.getSummary(req.user!.id);
    res.json(summary);
  } catch (error) {
    next(error);
  }
});

// GET /api/portfolio/allocations — Actual vs target allocation (AllocationSection)
router.get('/allocations', requireAuth, async (req, res, next) => {
  try {
    const allocations = await portfolioService.getAllocations(req.user!.id);
    res.json(allocations);
  } catch (error) {
    next(error);
  }
});

// GET /api/portfolio/instruments — Instrument breakdown with drift (InstrumentTable)
router.get('/instruments', requireAuth, async (req, res, next) => {
  try {
    const instruments = await portfolioService.getInstrumentBreakdown(req.user!.id);
    res.json(instruments);
  } catch (error) {
    next(error);
  }
});

// GET /api/portfolio/performance — Performance chart data (PerformanceSection)
router.get('/performance', requireAuth, async (req, res, next) => {
  try {
    const period = (req.query.period as string) || '30d';
    const performance = await portfolioService.getPerformanceHistory(req.user!.id, period);
    res.json(performance);
  } catch (error) {
    next(error);
  }
});

// PUT /api/portfolio/target-allocations — Update target allocations
const updateAllocationsSchema = z.object({
  allocations: z.array(
    z.object({
      instrumentId: z.string().uuid(),
      percentage: z.number().min(0).max(100),
    })
  ),
});

router.put(
  '/target-allocations',
  requireAuth,
  validate({ body: updateAllocationsSchema }),
  async (req, res, next) => {
    try {
      await portfolioService.updateTargetAllocations(req.user!.id, req.body.allocations);
      res.json({ success: true });
    } catch (error) {
      next(error);
    }
  }
);

// GET /api/portfolio/drift — Drift status (AlertCard)
router.get('/drift', requireAuth, async (req, res, next) => {
  try {
    const drift = await portfolioService.getDriftStatus(req.user!.id);
    res.json(drift);
  } catch (error) {
    next(error);
  }
});

export default router;
