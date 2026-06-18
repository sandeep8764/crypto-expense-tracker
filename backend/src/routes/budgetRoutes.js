import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  createBudget,
  getBudgets,
  getBudgetByMonth,
  updateBudget,
  deleteBudget,
  getCurrentMonthBudget,
} from '../controllers/budgetController.js';

const router = express.Router();

router.use(protect); // All routes require authentication

router.post('/', createBudget);
router.get('/', getBudgets);
router.get('/current-month', getCurrentMonthBudget);
router.get('/:month', getBudgetByMonth);
router.put('/:id', updateBudget);
router.delete('/:id', deleteBudget);

export default router;
