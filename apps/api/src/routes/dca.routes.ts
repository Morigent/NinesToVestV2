import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { dcaService } from '../services/dca.service.js';
import { z } from 'zod';

const router = Router();

// GET /api/dca/schedules — List active DCA schedules (ActiveScheduleCard)
router.get('/schedules', requireAuth, async (req, res, next) => {
  try {
    const schedules = await dcaService.getActiveSchedules(req.user!.id);
    res.json(schedules);
  } catch (error) {
    next(error);
  }
});

// POST /api/dca/schedules — Create new DCA schedule
const createScheduleSchema = z.object({
  name: z.string().min(1).max(100),
  totalAmount: z.number().positive(),
  frequency: z.enum(['daily', 'weekly', 'monthly']),
  dayOfWeek: z.number().int().min(0).max(6).optional(),
  dayOfMonth: z.number().int().min(1).max(31).optional(),
  fundingSourceId: z.string().uuid().optional(),
  allocations: z.array(
    z.object({
      instrumentId: z.string().uuid(),
      percentage: z.number().min(0).max(100),
    })
  ),
});

router.post(
  '/schedules',
  requireAuth,
  validate({ body: createScheduleSchema }),
  async (req, res, next) => {
    try {
      const schedule = await dcaService.createSchedule(req.user!.id, req.body);
      res.status(201).json(schedule);
    } catch (error) {
      next(error);
    }
  }
);

// GET /api/dca/schedules/:id — Get single schedule detail
router.get('/schedules/:id', requireAuth, async (req, res, next) => {
  try {
    const schedule = await dcaService.getScheduleById(req.user!.id, req.params.id as string);
    res.json(schedule);
  } catch (error) {
    next(error);
  }
});

// PUT /api/dca/schedules/:id — Update schedule
router.put('/schedules/:id', requireAuth, async (req, res, next) => {
  try {
    const schedule = await dcaService.updateSchedule(req.user!.id, req.params.id as string, req.body);
    res.json(schedule);
  } catch (error) {
    next(error);
  }
});

// PATCH /api/dca/schedules/:id/pause — Pause a schedule
router.patch('/schedules/:id/pause', requireAuth, async (req, res, next) => {
  try {
    const schedule = await dcaService.pauseSchedule(req.user!.id, req.params.id as string);
    res.json(schedule);
  } catch (error) {
    next(error);
  }
});

// PATCH /api/dca/schedules/:id/resume — Resume a schedule
router.patch('/schedules/:id/resume', requireAuth, async (req, res, next) => {
  try {
    const schedule = await dcaService.resumeSchedule(req.user!.id, req.params.id as string);
    res.json(schedule);
  } catch (error) {
    next(error);
  }
});

// GET /api/dca/next-execution — Next upcoming DCA execution (DcaCard dashboard)
router.get('/next-execution', requireAuth, async (req, res, next) => {
  try {
    const next_exec = await dcaService.getNextExecution(req.user!.id);
    res.json(next_exec);
  } catch (error) {
    next(error);
  }
});

// GET /api/dca/preview/:instrumentId — Execution preview (ExecutionPreview)
router.get('/preview/:instrumentId', requireAuth, async (req, res, next) => {
  try {
    const preview = await dcaService.getExecutionPreview(req.user!.id, req.params.instrumentId as string);
    res.json(preview);
  } catch (error) {
    next(error);
  }
});

// GET /api/dca/history — Execution history (HistoryTimeline)
router.get('/history', requireAuth, async (req, res, next) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const history = await dcaService.getExecutionHistory(req.user!.id, page, limit);
    res.json(history);
  } catch (error) {
    next(error);
  }
});

export default router;
