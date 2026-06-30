import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { settingsService } from '../services/settings.service.js';
import { z } from 'zod';

const router = Router();

// GET /api/settings — Get all user settings (Settings page)
router.get('/', requireAuth, async (req, res, next) => {
  try {
    const settings = await settingsService.getUserSettings(req.user!.id);
    res.json(settings);
  } catch (error) {
    next(error);
  }
});

// PUT /api/settings — Update all settings ("Save Changes" button)
router.put('/', requireAuth, async (req, res, next) => {
  try {
    const settings = await settingsService.updateUserSettings(req.user!.id, req.body);
    res.json(settings);
  } catch (error) {
    next(error);
  }
});

// PUT /api/settings/risk-profile — Update risk profile ("Retake Quiz")
const riskProfileSchema = z.object({
  riskProfileName: z.string().min(1),
  riskProfileDesc: z.string().optional(),
  volatilityTolerance: z.enum(['low', 'medium', 'high']),
});

router.put(
  '/risk-profile',
  requireAuth,
  validate({ body: riskProfileSchema }),
  async (req, res, next) => {
    try {
      const settings = await settingsService.updateRiskProfile(req.user!.id, req.body);
      res.json(settings);
    } catch (error) {
      next(error);
    }
  }
);

// PUT /api/settings/notifications — Update notification preferences
const notificationSchema = z.object({
  driftAlertEnabled: z.boolean().optional(),
  driftAlertThreshold: z.number().min(0).max(100).optional(),
  dcaConfirmations: z.boolean().optional(),
  dailyBriefingEmail: z.boolean().optional(),
  browserAlerts: z.boolean().optional(),
  emailSummary: z.boolean().optional(),
});

router.put(
  '/notifications',
  requireAuth,
  validate({ body: notificationSchema }),
  async (req, res, next) => {
    try {
      const settings = await settingsService.updateNotificationPrefs(req.user!.id, req.body);
      res.json(settings);
    } catch (error) {
      next(error);
    }
  }
);

// PUT /api/settings/dca-engine — Update DCA engine settings
const dcaEngineSchema = z.object({
  autoExecution: z.boolean().optional(),
  defaultFrequency: z.enum(['daily', 'weekly', 'monthly']).optional(),
});

router.put(
  '/dca-engine',
  requireAuth,
  validate({ body: dcaEngineSchema }),
  async (req, res, next) => {
    try {
      const settings = await settingsService.updateDcaEngineSettings(req.user!.id, req.body);
      res.json(settings);
    } catch (error) {
      next(error);
    }
  }
);

// GET /api/settings/funding-sources — Get funding sources
router.get('/funding-sources', requireAuth, async (req, res, next) => {
  try {
    const sources = await settingsService.getFundingSources(req.user!.id);
    res.json(sources);
  } catch (error) {
    next(error);
  }
});

// PUT /api/settings/funding-sources/default — Set default funding source
const defaultSourceSchema = z.object({
  sourceId: z.string().uuid(),
});

router.put(
  '/funding-sources/default',
  requireAuth,
  validate({ body: defaultSourceSchema }),
  async (req, res, next) => {
    try {
      await settingsService.setDefaultFundingSource(req.user!.id, req.body.sourceId);
      res.json({ success: true });
    } catch (error) {
      next(error);
    }
  }
);

// GET /api/settings/subscription — Get subscription info
router.get('/subscription', requireAuth, async (req, res, next) => {
  try {
    const subscription = await settingsService.getSubscription(req.user!.id);
    res.json(subscription);
  } catch (error) {
    next(error);
  }
});

export default router;
