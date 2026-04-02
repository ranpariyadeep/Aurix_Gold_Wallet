import mongoose from 'mongoose';

const walletSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
    },
    eurBalance: {
      type: Number,
      default: 1000,
      min: [0, 'EUR balance cannot be negative'],
      validate: {
        validator: (v) => Number.isFinite(v),
        message: 'EUR balance must be a valid number',
      },
    },
    goldBalance: {
      type: Number,
      default: 0,
      min: [0, 'Gold balance cannot be negative'],
      validate: {
        validator: (v) => Number.isFinite(v),
        message: 'Gold balance must be a valid number',
      },
    },
    totalInvested: {
      type: Number,
      default: 0,
      description: 'Total amount invested in gold (EUR)',
    },
    totalGoldSold: {
      type: Number,
      default: 0,
      description: 'Total amount earned from selling gold (EUR)',
    },
    currentPortfolioValue: {
      type: Number,
      default: 0,
      description: 'Current market value of gold holdings (EUR)',
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
walletSchema.index({ userId: 1 });

// Method to get wallet summary
walletSchema.methods.getSummary = function () {
  return {
    eurBalance: this.eurBalance,
    goldBalance: this.goldBalance,
    totalInvested: this.totalInvested,
    totalGoldSold: this.totalGoldSold,
    currentPortfolioValue: this.currentPortfolioValue,
    totalValue: this.eurBalance + this.currentPortfolioValue,
  };
};

const Wallet = mongoose.model('Wallet', walletSchema);

export default Wallet;
