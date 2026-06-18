import mongoose from 'mongoose';

const BudgetSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    monthlyLimit: {
      type: Number,
      required: [true, 'Please provide a monthly limit'],
      min: 0,
    },
    month: {
      type: String,
      required: true,
      match: [/^\d{4}-\d{2}$/, 'Month must be in YYYY-MM format'],
    },
    spent: {
      type: Number,
      default: 0,
      min: 0,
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

// Unique index on userId and month
BudgetSchema.index({ userId: 1, month: 1 }, { unique: true });

export default mongoose.model('Budget', BudgetSchema);
