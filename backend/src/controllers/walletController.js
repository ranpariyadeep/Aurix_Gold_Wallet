import walletService from '../services/walletService.js';
import priceService from '../services/priceService.js';
import { RESPONSE_CODES } from '../config/constants.js';

export const walletController = {
  // Get wallet
  getWallet: async (req, res, next) => {
    try {
      const wallet = await walletService.getWalletByUserId(req.user.id);

      const currentPrice = priceService.getCurrentPrice();
      wallet.currentPortfolioValue = wallet.goldBalance * currentPrice;

      res.status(RESPONSE_CODES.SUCCESS).json({
        success: true,
        wallet: wallet.getSummary(),
        currentGoldPrice: currentPrice,
      });
    } catch (error) {
      next(error);
    }
  },

  // Get wallet summary
  getWalletSummary: async (req, res, next) => {
    try {
      const summary = await walletService.getWalletSummary(req.user.id);
      const currentPrice = priceService.getCurrentPrice();
      const priceStats = priceService.getPriceStats();

      res.status(RESPONSE_CODES.SUCCESS).json({
        success: true,
        summary,
        currentPrice,
        priceStats,
      });
    } catch (error) {
      next(error);
    }
  },

  // Get public price info (no auth)
  getPublicPrice: async (req, res, next) => {
    try {
      let currentPrice = priceService.getCurrentPrice();
      let priceStats = priceService.getPriceStats();
      const source = 'mock';

      priceStats.open = priceStats.current;
      priceStats.volume = 'n/a';

      res.status(RESPONSE_CODES.SUCCESS).json({
        success: true,
        currentPrice,
        priceStats,
        source,
      });
    } catch (error) {
      next(error);
    }
  },

  // Get price info
  getPriceInfo: async (req, res, next) => {
    try {
      const currentPrice = priceService.getCurrentPrice();
      const priceStats = priceService.getPriceStats();
      const priceHistory = priceService.getPriceHistory(7);

      res.status(RESPONSE_CODES.SUCCESS).json({
        success: true,
        currentPrice,
        priceStats,
        priceHistory,
      });
    } catch (error) {
      next(error);
    }
  },
};

export default walletController;
