import mongoose from 'mongoose';

const TransactionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    txHash: {
      type: String,
      default: null,
    },
    amount: {
      type: Number,
      required: [true, 'Please provide an amount'],
    },
    category: {
      type: String,
      enum: ['Food', 'Shopping', 'Gaming', 'Education', 'Investment', 'Other'],
      default: 'Other',
    },
    date: {
      type: Date,
      default: Date.now,
    },
    description: {
      type: String,
      trim: true,
    },
    type: {
      type: String,
      enum: ['income', 'expense'],
      default: 'expense',
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Index for faster queries
TransactionSchema.index({ userId: 1, date: -1 });
TransactionSchema.index({ userId: 1, category: 1 });

export default mongoose.model('Transaction', TransactionSchema);
