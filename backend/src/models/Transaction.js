import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
    },
    type: {
      type: String,
      enum: ['buy', 'sell', 'transfer'],
      required: [true, 'Transaction type is required'],
    },
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
      min: [0.01, 'Amount must be greater than 0.01'],
      validate: {
        validator: (v) => Number.isFinite(v),
        message: 'Amount must be a valid number',
      },
    },
    goldQuantity: {
      type: Number,
      required: [true, 'Gold quantity is required'],
      min: [0.01, 'Gold quantity must be greater than 0.01'],
      validate: {
        validator: (v) => Number.isFinite(v),
        message: 'Gold quantity must be a valid number',
      },
    },
    pricePerGram: {
      type: Number,
      required: [true, 'Price per gram is required'],
      min: [0.01, 'Price must be greater than 0'],
    },
    eurBefore: {
      type: Number,
      required: true,
      description: 'EUR balance before transaction',
    },
    eurAfter: {
      type: Number,
      required: true,
      description: 'EUR balance after transaction',
    },
    goldBefore: {
      type: Number,
      required: true,
      description: 'Gold balance before transaction',
    },
    goldAfter: {
      type: Number,
      required: true,
      description: 'Gold balance after transaction',
    },
    status: {
      type: String,
      enum: ['pending', 'completed', 'failed'],
      default: 'completed',
    },
    description: {
      type: String,
      trim: true,
    },
    recipientUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      description: 'For transfer transactions',
    },
    fee: {
      type: Number,
      default: 0,
      description: 'Transaction fee (if any)',
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for faster queries
transactionSchema.index({ userId: 1, createdAt: -1 });
transactionSchema.index({ userId: 1, type: 1 });
transactionSchema.index({ createdAt: -1 });

// Method to get transaction details
transactionSchema.methods.getDetails = function () {
  return {
    id: this._id,
    type: this.type,
    amount: this.amount,
    goldQuantity: this.goldQuantity,
    pricePerGram: this.pricePerGram,
    eurBefore: this.eurBefore,
    eurAfter: this.eurAfter,
    goldBefore: this.goldBefore,
    goldAfter: this.goldAfter,
    status: this.status,
    createdAt: this.createdAt,
    fee: this.fee,
  };
};

const Transaction = mongoose.model('Transaction', transactionSchema);

export default Transaction;
