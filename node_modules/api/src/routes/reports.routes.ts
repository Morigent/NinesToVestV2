import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { reportsService } from '../services/reports.service.js';

const router = Router();

// GET /api/reports/latest — Latest monthly report (ReportCard dashboard)
router.get('/latest', requireAuth, async (req, res, next) => {
  try {
    const report = await reportsService.getLatestReport(req.user!.id);
    res.json(report);
  } catch (error) {
    next(error);
  }
});

// GET /api/reports — List all reports (paginated)
router.get('/', requireAuth, async (req, res, next) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const reports = await reportsService.listReports(req.user!.id, page, limit);
    res.json(reports);
  } catch (error) {
    next(error);
  }
});

// GET /api/reports/:id — Get full report by ID
router.get('/:id', requireAuth, async (req, res, next) => {
  try {
    const report = await reportsService.getReportById(req.user!.id, req.params.id as string);
    res.json(report);
  } catch (error) {
    next(error);
  }
});

export default router;
