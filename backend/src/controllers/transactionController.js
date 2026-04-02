import transactionService from '../services/transactionService.js';
import priceService from '../services/priceService.js';
import { RESPONSE_CODES, ERROR_MESSAGES, VALIDATION } from '../config/constants.js';

export const transactionController = {
  // Buy gold
  buyGold: async (req, res, next) => {
    try {
      const { eurAmount } = req.body;

      // Validate input
      if (!eurAmount || eurAmount <= 0) {
        return res.status(RESPONSE_CODES.BAD_REQUEST).json({
          success: false,
          message: 'EUR amount must be greater than 0',
        });
      }

      if (eurAmount < VALIDATION.MIN_TRANSACTION_AMOUNT || eurAmount > VALIDATION.MAX_TRANSACTION_AMOUNT) {
        return res.status(RESPONSE_CODES.BAD_REQUEST).json({
          success: false,
          message: `Amount must be between ${VALIDATION.MIN_TRANSACTION_AMOUNT} and ${VALIDATION.MAX_TRANSACTION_AMOUNT}`,
        });
      }

      const spotPrice = priceService.getCurrentPrice();
      console.log(`[BUY-CONTROLLER] spotPrice: ${spotPrice}`);
      
      if (!spotPrice || spotPrice <= 0 || isNaN(spotPrice)) {
        console.error(`[BUY-CONTROLLER] Invalid spotPrice: ${spotPrice}`);
        return res.status(RESPONSE_CODES.INTERNAL_ERROR).json({
          success: false,
          message: 'Invalid gold price received from price service',
        });
      }
      
      const buyPrice = spotPrice * 1.01; // Buy price = spot + 1%
      console.log(`[BUY-CONTROLLER] buyPrice (with 1% markup): ${buyPrice}`);
      
      const goldGrams = eurAmount / buyPrice; // Gold you get at buy price
      console.log(`[BUY-CONTROLLER] goldGrams calculated: ${goldGrams}`);

      const result = await transactionService.createBuyTransaction(req.user.id, goldGrams, buyPrice, eurAmount);

      res.status(RESPONSE_CODES.CREATED).json({
        success: true,
        ...result,
      });
    } catch (error) {
      if (error.message === ERROR_MESSAGES.INSUFFICIENT_BALANCE) {
        return res.status(RESPONSE_CODES.CONFLICT).json({
          success: false,
          message: error.message,
        });
      }
      next(error);
    }
  },

  // Sell gold
  sellGold: async (req, res, next) => {
    try {
      const { goldGrams } = req.body;

      console.log(`[SELL_CONTROLLER] === STARTING SELL CONTROLLER ===`);
      console.log(`[SELL_CONTROLLER] Requested goldGrams: ${goldGrams}`);

      // Validate input
      if (!goldGrams || goldGrams <= 0) {
        return res.status(RESPONSE_CODES.BAD_REQUEST).json({
          success: false,
          message: 'Gold amount must be greater than 0',
        });
      }

      if (goldGrams < VALIDATION.MIN_GOLD_GRAMS || goldGrams > VALIDATION.MAX_GOLD_GRAMS) {
        return res.status(RESPONSE_CODES.BAD_REQUEST).json({
          success: false,
          message: `Gold amount must be between ${VALIDATION.MIN_GOLD_GRAMS} and ${VALIDATION.MAX_GOLD_GRAMS} grams`,
        });
      }

      const spotPrice = priceService.getCurrentPrice();
      console.log(`[SELL_CONTROLLER] Spot price: ${spotPrice}`);
      
      const sellPrice = spotPrice * 0.99; // ✅ CORRECT: Apply 1% sell discount
      console.log(`[SELL_CONTROLLER] Sell price: ${sellPrice}`);
      
      const eurAmount = goldGrams * sellPrice; // ✅ FIXED: Use sellPrice, not spotPrice
      console.log(`[SELL_CONTROLLER] Calculated EUR amount: ${eurAmount}`);
      console.log(`[SELL_CONTROLLER] Formula: ${goldGrams} * ${sellPrice} = ${eurAmount}`);

      const result = await transactionService.createSellTransaction(req.user.id, goldGrams, sellPrice, eurAmount);
      console.log(`[SELL_CONTROLLER] Transaction service result:`, result);

      res.status(RESPONSE_CODES.CREATED).json({
        success: true,
        ...result,
      });
    } catch (error) {
      if (error.message === ERROR_MESSAGES.INSUFFICIENT_GOLD) {
        return res.status(RESPONSE_CODES.CONFLICT).json({
          success: false,
          message: error.message,
        });
      }
      next(error);
    }
  },

  // Get transaction history
  getTransactionHistory: async (req, res, next) => {
    try {
      const { type, page = 1, limit = 20 } = req.query;

      const skip = (page - 1) * limit;

      const result = await transactionService.getUserTransactions(req.user.id, {
        type,
        limit: parseInt(limit),
        skip: parseInt(skip),
      });

      res.status(RESPONSE_CODES.SUCCESS).json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  },

  // Get transaction details
  getTransactionDetails: async (req, res, next) => {
    try {
      const { transactionId } = req.params;

      const transaction = await transactionService.getTransactionById(transactionId);

      res.status(RESPONSE_CODES.SUCCESS).json({
        success: true,
        transaction,
      });
    } catch (error) {
      if (error.message === ERROR_MESSAGES.NOT_FOUND) {
        return res.status(RESPONSE_CODES.NOT_FOUND).json({
          success: false,
          message: error.message,
        });
      }
      next(error);
    }
  },

  // Get transaction statistics
  getTransactionStats: async (req, res, next) => {
    try {
      const stats = await transactionService.getTransactionStats(req.user.id);

      res.status(RESPONSE_CODES.SUCCESS).json({
        success: true,
        stats,
      });
    } catch (error) {
      next(error);
    }
  },
};

export default transactionController;
