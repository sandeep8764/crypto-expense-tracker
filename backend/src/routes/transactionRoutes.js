import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  createTransaction,
  getTransactions,
  getTransaction,
  updateTransaction,
  deleteTransaction,
  getMonthlyStats,
} from '../controllers/transactionController.js';

const router = express.Router();

router.use(protect); // All routes require authentication

router.post('/', createTransaction);
router.get('/', getTransactions);
router.get('/monthly-stats', getMonthlyStats);
router.get('/:id', getTransaction);
router.put('/:id', updateTransaction);
router.delete('/:id', deleteTransaction);

export default router;
