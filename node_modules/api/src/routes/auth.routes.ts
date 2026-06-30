import { Router } from 'express';
import { authHandler } from '../services/auth.service.js';

const router = Router();

// Better Auth handles all auth routes internally:
// POST /api/auth/sign-up/email
// POST /api/auth/sign-in/email
// POST /api/auth/sign-out
// GET  /api/auth/session
// GET  /api/auth/callback/:provider
router.all('/api/auth/*splat', (req, res) => {
  return authHandler(req, res);
});

export default router;
