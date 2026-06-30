import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { userService } from '../services/user.service.js';

const router = Router();

// GET /api/user/profile — Get current user's profile
router.get('/profile', requireAuth, async (req, res, next) => {
  try {
    const profile = await userService.getProfile(req.user!.id);
    res.json(profile);
  } catch (error) {
    next(error);
  }
});

// PUT /api/user/profile — Update current user's profile
router.put('/profile', requireAuth, async (req, res, next) => {
  try {
    const { name, image } = req.body;
    const updated = await userService.updateProfile(req.user!.id, { name, image });
    res.json(updated);
  } catch (error) {
    next(error);
  }
});

export default router;
