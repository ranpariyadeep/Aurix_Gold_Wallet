import Wallet from '../models/Wallet.js';
import User from '../models/User.js';
import priceService from './priceService.js';
import { ERROR_MESSAGES } from '../config/constants.js';

export const walletService = {
  // Get wallet by user ID
  getWalletByUserId: async (userId) => {
    try {
      const wallet = await Wallet.findOne({ userId });
      if (!wallet) {
        throw new Error('Wallet not found');
      }
      return wallet;
    } catch (error) {
      throw error;
    }
  },

  // Create wallet for user
  createWallet: async (userId) => {
    try {
      const user = await User.findById(userId);
      if (!user) {
        throw new Error(ERROR_MESSAGES.USER_NOT_FOUND);
      }

      const wallet = await Wallet.create({
        userId,
        eurBalance: 1000,
        goldBalance: 0,
      });

      return wallet;
    } catch (error) {
      throw error;
    }
  },

  // Get wallet summary
  getWalletSummary: async (userId) => {
    try {
      console.log(`[WALLET_SERVICE] === GETTING WALLET SUMMARY ===`);
      console.log(`[WALLET_SERVICE] userId: ${userId}`);
      
      const wallet = await Wallet.findOne({ userId });
      if (!wallet) {
        console.log(`[WALLET_SERVICE] Wallet not found for userId: ${userId}`);
        throw new Error('Wallet not found');
      }

      console.log(`[WALLET_SERVICE] Raw wallet from DB:`);
      console.log(`[WALLET_SERVICE] - _id: ${wallet._id}`);
      console.log(`[WALLET_SERVICE] - eurBalance: ${wallet.eurBalance}`);
      console.log(`[WALLET_SERVICE] - goldBalance: ${wallet.goldBalance}`);
      console.log(`[WALLET_SERVICE] - totalInvested: ${wallet.totalInvested}`);
      console.log(`[WALLET_SERVICE] - totalGoldSold: ${wallet.totalGoldSold}`);

      // Ensure portfolio value reflects latest market price
      const currentGoldPrice = priceService.getCurrentPrice();
      console.log(`[WALLET_SERVICE] Current gold price: ${currentGoldPrice}`);
      
      wallet.currentPortfolioValue = wallet.goldBalance * currentGoldPrice;
      console.log(`[WALLET_SERVICE] Calculated portfolio value: ${wallet.currentPortfolioValue}`);
      
      console.log(`[WALLET_SERVICE] Saving wallet with updated portfolio value...`);
      await wallet.save();
      console.log(`[WALLET_SERVICE] Wallet saved successfully`);

      const summary = wallet.getSummary();
      console.log(`[WALLET_SERVICE] Final summary being returned:`, summary);
      console.log(`[WALLET_SERVICE] =================`);
      
      return summary;
    } catch (error) {
      console.error(`[WALLET_SERVICE] Error in getWalletSummary:`, error.message);
      throw error;
    }
  },

  // Update EUR balance
  updateEurBalance: async (userId, amount, operation = 'add') => {
    try {
      const wallet = await Wallet.findOne({ userId });
      if (!wallet) {
        throw new Error('Wallet not found');
      }

      if (operation === 'add') {
        wallet.eurBalance += amount;
      } else if (operation === 'subtract') {
        if (wallet.eurBalance + 0.01 < amount) {
          throw new Error(ERROR_MESSAGES.INSUFFICIENT_BALANCE);
        }
        wallet.eurBalance -= amount;
      }

      await wallet.save();
      return wallet;
    } catch (error) {
      throw error;
    }
  },

  // Update gold balance
  updateGoldBalance: async (userId, amount, operation = 'add') => {
    try {
      const wallet = await Wallet.findOne({ userId });
      if (!wallet) {
        throw new Error('Wallet not found');
      }

      if (operation === 'add') {
        wallet.goldBalance += amount;
      } else if (operation === 'subtract') {
        if (wallet.goldBalance + 0.001 < amount) {
          throw new Error(ERROR_MESSAGES.INSUFFICIENT_GOLD);
        }
        wallet.goldBalance -= amount;
      }

      await wallet.save();
      return wallet;
    } catch (error) {
      throw error;
    }
  },

  // Update portfolio value
  updatePortfolioValue: async (userId, goldQuantity, pricePerGram) => {
    try {
      const wallet = await Wallet.findOne({ userId });
      if (!wallet) {
        throw new Error('Wallet not found');
      }

      wallet.currentPortfolioValue = goldQuantity * pricePerGram;
      await wallet.save();
      return wallet;
    } catch (error) {
      throw error;
    }
  },

  // Update invested and sold tracking
  updateTracking: async (userId, type, amount, goldQuantity) => {
    try {
      const wallet = await Wallet.findOne({ userId });
      if (!wallet) {
        throw new Error('Wallet not found');
      }

      if (type === 'buy') {
        wallet.totalInvested += amount;
      } else if (type === 'sell') {
        wallet.totalGoldSold += amount;
      }

      await wallet.save();
      return wallet;
    } catch (error) {
      throw error;
    }
  },
};

export default walletService;
