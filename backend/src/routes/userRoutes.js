import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  getProfile,
  updateProfile,
  connectWallet,
  getDashboard,
} from '../controllers/userController.js';

const router = express.Router();

router.use(protect); // All routes require authentication

router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.post('/wallet', connectWallet);
router.get('/dashboard', getDashboard);

export default router;
