import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { alertsService } from '../services/alerts.service.js';

const router = Router();

// GET /api/alerts — Get active drift alerts (AlertCard, notification badges)
router.get('/', requireAuth, async (req, res, next) => {
  try {
    const alerts = await alertsService.getActiveAlerts(req.user!.id);
    res.json(alerts);
  } catch (error) {
    next(error);
  }
});

// PATCH /api/alerts/:id/read — Mark alert as read
router.patch('/:id/read', requireAuth, async (req, res, next) => {
  try {
    const alert = await alertsService.markAlertRead(req.user!.id, req.params.id as string);
    res.json(alert);
  } catch (error) {
    next(error);
  }
});

// PATCH /api/alerts/:id/dismiss — Dismiss an alert
router.patch('/:id/dismiss', requireAuth, async (req, res, next) => {
  try {
    const alert = await alertsService.dismissAlert(req.user!.id, req.params.id as string);
    res.json(alert);
  } catch (error) {
    next(error);
  }
});

export default router;
