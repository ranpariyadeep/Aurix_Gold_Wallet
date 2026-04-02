import express from 'express';
import { transactionController } from '../controllers/index.js';
import { authMiddleware } from '../middleware/index.js';
import { validate, schemas } from '../middleware/validation.js';

const router = express.Router();

// All transaction routes are protected
router.use(authMiddleware);

// Buy gold
router.post('/buy', validate(schemas.buyGold), transactionController.buyGold);

// Sell gold
router.post('/sell', validate(schemas.sellGold), transactionController.sellGold);

// Get transaction history
router.get('/history', transactionController.getTransactionHistory);

// Get transaction details
router.get('/:transactionId', transactionController.getTransactionDetails);

// Get statistics
router.get('/stats/overview', transactionController.getTransactionStats);

export default router;
