import Transaction from '../models/Transaction.js';
import Wallet from '../models/Wallet.js';
import walletService from './walletService.js';
import { ERROR_MESSAGES, SUCCESS_MESSAGES, VALIDATION } from '../config/constants.js';

export const transactionService = {
  // Create buy transaction
  createBuyTransaction: async (userId, goldGrams, pricePerGram, eurAmount) => {
    try {
      // Validate input
      if (goldGrams <= 0 || isNaN(goldGrams)) {
        console.error(`[BUY] Invalid goldGrams: ${goldGrams}`);
        throw new Error(ERROR_MESSAGES.INVALID_AMOUNT);
      }
      
      if (eurAmount <= 0 || isNaN(eurAmount)) {
        console.error(`[BUY] Invalid eurAmount: ${eurAmount}`);
        throw new Error(ERROR_MESSAGES.INVALID_AMOUNT);
      }
      
      if (goldGrams < VALIDATION.MIN_GOLD_GRAMS) {
        console.error(`[BUY] goldGrams (${goldGrams}) below minimum (${VALIDATION.MIN_GOLD_GRAMS})`);
        throw new Error(`Minimum transaction amount is ${VALIDATION.MIN_GOLD_GRAMS} grams`);
      }

      // Use provided eurAmount directly (avoids floating-point recalculation errors)
      if (!eurAmount) {
        eurAmount = goldGrams * pricePerGram;
      }

      console.log(`[BUY] === STARTING BUY TRANSACTION ===`);
      console.log(`[BUY] userId: ${userId}`);
      console.log(`[BUY] goldGrams: ${goldGrams}`);
      console.log(`[BUY] pricePerGram: ${pricePerGram}`);
      console.log(`[BUY] eurAmount: ${eurAmount}`);

      // Get wallet
      const wallet = await Wallet.findOne({ userId });
      if (!wallet) {
        throw new Error('Wallet not found');
      }

      console.log(`[BUY] Wallet found - ID: ${wallet._id}`);
      console.log(`[BUY] Current DB state - EUR: ${wallet.eurBalance}, Gold: ${wallet.goldBalance}`);

      // Check balance (allow small floating-point rounding differences - up to 1 cent)
      if (wallet.eurBalance + 0.01 < eurAmount) {
        throw new Error(ERROR_MESSAGES.INSUFFICIENT_BALANCE);
      }

      // Store balances before transaction
      const eurBefore = wallet.eurBalance;
      const goldBefore = wallet.goldBalance;

      // Update wallet
      console.log(`[BUY] BEFORE UPDATE: EUR ${wallet.eurBalance}, Gold ${wallet.goldBalance}`);
      wallet.eurBalance = Math.max(0, wallet.eurBalance - eurAmount);
      wallet.goldBalance += goldGrams;
      wallet.totalInvested += eurAmount;
      wallet.currentPortfolioValue = wallet.goldBalance * pricePerGram;
      console.log(`[BUY] AFTER UPDATE (before save): EUR ${wallet.eurBalance}, Gold ${wallet.goldBalance}`);
      console.log(`[BUY] Calling wallet.save()...`);

      const savedWallet = await wallet.save();
      console.log(`[BUY] =================`);
      console.log(`[BUY] SAVED to DB!`);
      console.log(`[BUY] Saved wallet eurBalance: ${savedWallet.eurBalance}`);
      console.log(`[BUY] Saved wallet goldBalance: ${savedWallet.goldBalance}`);

      // Verify save was successful by fetching fresh from DB
      const verificationWallet = await Wallet.findOne({ userId });
      console.log(`[BUY] VERIFICATION - Fresh fetch from DB:`);
      console.log(`[BUY] Verification wallet EUR: ${verificationWallet.eurBalance}`);
      console.log(`[BUY] Verification wallet Gold: ${verificationWallet.goldBalance}`);
      console.log(`[BUY] =================`);

      // Create transaction record
      const transaction = await Transaction.create({
        userId,
        type: 'buy',
        amount: eurAmount,
        goldQuantity: goldGrams,
        pricePerGram,
        eurBefore,
        eurAfter: wallet.eurBalance,
        goldBefore,
        goldAfter: wallet.goldBalance,
        status: 'completed',
        description: `Purchased ${goldGrams.toFixed(4)} grams of gold`,
      });

      return {
        message: SUCCESS_MESSAGES.BUY_SUCCESS,
        transaction: transaction.getDetails(),
        wallet: wallet.getSummary(),
      };
    } catch (error) {
      throw error;
    }
  },

  // Create sell transaction
  createSellTransaction: async (userId, goldGrams, pricePerGram, eurAmount) => {
    try {
      // Validate input
      if (goldGrams <= 0 || isNaN(goldGrams)) {
        console.error(`[SELL] Invalid goldGrams: ${goldGrams}`);
        throw new Error(ERROR_MESSAGES.INVALID_AMOUNT);
      }
      
      if (goldGrams < VALIDATION.MIN_GOLD_GRAMS) {
        console.error(`[SELL] goldGrams (${goldGrams}) below minimum (${VALIDATION.MIN_GOLD_GRAMS})`);
        throw new Error(`Minimum transaction amount is ${VALIDATION.MIN_GOLD_GRAMS} grams`);
      }

      // Use provided eurAmount directly (avoids floating-point recalculation errors)
      if (!eurAmount) {
        eurAmount = goldGrams * pricePerGram;
      }

      console.log(`[SELL] === STARTING SELL TRANSACTION ===`);
      console.log(`[SELL] userId: ${userId}`);
      console.log(`[SELL] goldGrams: ${goldGrams}`);
      console.log(`[SELL] pricePerGram: ${pricePerGram}`);
      console.log(`[SELL] eurAmount: ${eurAmount}`);

      // Get wallet
      const wallet = await Wallet.findOne({ userId });
      if (!wallet) {
        throw new Error('Wallet not found');
      }

      console.log(`[SELL] Wallet found - ID: ${wallet._id}`);
      console.log(`[SELL] Current DB state - EUR: ${wallet.eurBalance}, Gold: ${wallet.goldBalance}`);

      // Check gold balance (allow small floating-point rounding differences - up to 0.001g)
      if (wallet.goldBalance + 0.001 < goldGrams) {
        throw new Error(ERROR_MESSAGES.INSUFFICIENT_GOLD);
      }

      // Store balances before transaction
      const eurBefore = wallet.eurBalance;
      const goldBefore = wallet.goldBalance;

      // Update wallet
      console.log(`[SELL] BEFORE UPDATE: EUR ${wallet.eurBalance}, Gold ${wallet.goldBalance}`);
      wallet.eurBalance += eurAmount;
      wallet.goldBalance = Math.max(0, wallet.goldBalance - goldGrams);
      wallet.totalGoldSold += eurAmount;
      wallet.currentPortfolioValue = wallet.goldBalance * pricePerGram;
      console.log(`[SELL] AFTER UPDATE (before save): EUR ${wallet.eurBalance}, Gold ${wallet.goldBalance}`);
      console.log(`[SELL] Calling wallet.save()...`);

      const savedWallet = await wallet.save();
      console.log(`[SELL] =================`);
      console.log(`[SELL] SAVED to DB!`);
      console.log(`[SELL] Saved wallet eurBalance: ${savedWallet.eurBalance}`);
      console.log(`[SELL] Saved wallet goldBalance: ${savedWallet.goldBalance}`);

      // Verify save was successful by fetching fresh from DB
      const verificationWallet = await Wallet.findOne({ userId });
      console.log(`[SELL] VERIFICATION - Fresh fetch from DB:`);
      console.log(`[SELL] Verification wallet EUR: ${verificationWallet.eurBalance}`);
      console.log(`[SELL] Verification wallet Gold: ${verificationWallet.goldBalance}`);
      console.log(`[SELL] =================`);

      // Create transaction record
      const transaction = await Transaction.create({
        userId,
        type: 'sell',
        amount: eurAmount,
        goldQuantity: goldGrams,
        pricePerGram,
        eurBefore,
        eurAfter: wallet.eurBalance,
        goldBefore,
        goldAfter: wallet.goldBalance,
        status: 'completed',
        description: `Sold ${goldGrams.toFixed(4)} grams of gold`,
      });

      return {
        message: SUCCESS_MESSAGES.SELL_SUCCESS,
        transaction: transaction.getDetails(),
        wallet: wallet.getSummary(),
      };
    } catch (error) {
      throw error;
    }
  },

  // Get user transactions
  getUserTransactions: async (userId, filters = {}) => {
    try {
      const { type, limit = 20, skip = 0 } = filters;

      console.log(`[TRANSACTION_SERVICE] === GETTING USER TRANSACTIONS ===`);
      console.log(`[TRANSACTION_SERVICE] userId: ${userId}, type: ${type}, limit: ${limit}, skip: ${skip}`);

      const query = { userId };
      if (type) query.type = type;

      const transactions = await Transaction.find(query)
        .sort({ createdAt: -1 })
        .limit(limit)
        .skip(skip);

      console.log(`[TRANSACTION_SERVICE] Found ${transactions.length} transactions`);
      transactions.forEach((t, i) => {
        console.log(`[TRANSACTION_SERVICE] Transaction ${i+1}:`);
        console.log(`[TRANSACTION_SERVICE] - ID: ${t._id}`);
        console.log(`[TRANSACTION_SERVICE] - Type: ${t.type}`);
        console.log(`[TRANSACTION_SERVICE] - Amount: ${t.amount}`);
        console.log(`[TRANSACTION_SERVICE] - Gold Quantity: ${t.goldQuantity}`);
        console.log(`[TRANSACTION_SERVICE] - Price Per Gram: ${t.pricePerGram}`);
        console.log(`[TRANSACTION_SERVICE] - EUR Before: ${t.eurBefore}`);
        console.log(`[TRANSACTION_SERVICE] - EUR After: ${t.eurAfter}`);
      });

      const total = await Transaction.countDocuments(query);

      const result = {
        transactions: transactions.map((t) => t.getDetails()),
        total,
        page: Math.floor(skip / limit) + 1,
        pages: Math.ceil(total / limit),
      };

      console.log(`[TRANSACTION_SERVICE] Returning ${result.transactions.length} transaction details`);
      console.log(`[TRANSACTION_SERVICE] =================`);

      return result;
    } catch (error) {
      console.error(`[TRANSACTION_SERVICE] Error in getUserTransactions:`, error.message);
      throw error;
    }
  },

  // Get transaction by ID
  getTransactionById: async (transactionId) => {
    try {
      const transaction = await Transaction.findById(transactionId);
      if (!transaction) {
        throw new Error(ERROR_MESSAGES.NOT_FOUND);
      }
      return transaction.getDetails();
    } catch (error) {
      throw error;
    }
  },

  // Get transaction statistics
  getTransactionStats: async (userId) => {
    try {
      const buyTransactions = await Transaction.find({
        userId,
        type: 'buy',
      });
      const sellTransactions = await Transaction.find({
        userId,
        type: 'sell',
      });

      const totalBuyAmount = buyTransactions.reduce((sum, t) => sum + t.amount, 0);
      const totalSellAmount = sellTransactions.reduce((sum, t) => sum + t.amount, 0);
      const totalBuyGold = buyTransactions.reduce((sum, t) => sum + t.goldQuantity, 0);
      const totalSellGold = sellTransactions.reduce((sum, t) => sum + t.goldQuantity, 0);

      return {
        totalBuyTransactions: buyTransactions.length,
        totalSellTransactions: sellTransactions.length,
        totalBuyAmount,
        totalSellAmount,
        totalBuyGold,
        totalSellGold,
        profit: totalSellAmount - totalBuyAmount,
      };
    } catch (error) {
      throw error;
    }
  },
};

export default transactionService;
