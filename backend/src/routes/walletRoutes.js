import express from 'express';
import { walletController } from '../controllers/index.js';
import { authMiddleware } from '../middleware/index.js';

const router = express.Router();

// Public price endpoint for landing page and unauthenticated view
router.get('/public/price', walletController.getPublicPrice);

// All other wallet routes are protected
router.use(authMiddleware);

// Get wallet details
router.get('/balance', walletController.getWallet);
router.get('/summary', walletController.getWalletSummary);

// Price information
router.get('/price', walletController.getPriceInfo);

export default router;
