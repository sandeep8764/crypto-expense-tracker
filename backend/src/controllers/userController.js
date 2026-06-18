import User from '../models/User.js';
import Transaction from '../models/Transaction.js';
import Budget from '../models/Budget.js';
import { getETHBalance, validateWalletAddress } from '../utils/web3.js';

export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        walletAddress: user.walletAddress,
        ethBalance: user.ethBalance,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { name, email } = req.body;

    const user = await User.findByIdAndUpdate(
      req.userId,
      { name, email },
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        walletAddress: user.walletAddress,
        ethBalance: user.ethBalance,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const connectWallet = async (req, res) => {
  try {
    const { walletAddress } = req.body;

    if (!walletAddress) {
      return res.status(400).json({ message: 'Please provide a wallet address' });
    }

    if (!validateWalletAddress(walletAddress)) {
      return res.status(400).json({ message: 'Invalid wallet address' });
    }

    // Check if wallet already connected to another user
    const existingUser = await User.findOne({ 
      walletAddress: walletAddress.toLowerCase(),
      _id: { $ne: req.userId }
    });

    if (existingUser) {
      return res.status(400).json({ message: 'Wallet already connected to another user' });
    }

    // Get ETH balance
    const ethBalance = await getETHBalance(walletAddress);

    const user = await User.findByIdAndUpdate(
      req.userId,
      { 
        walletAddress: walletAddress.toLowerCase(),
        ethBalance: parseFloat(ethBalance)
      },
      { new: true }
    );

    res.json({
      success: true,
      message: 'Wallet connected successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        walletAddress: user.walletAddress,
        ethBalance: user.ethBalance,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getDashboard = async (req, res) => {
  try {
    const currentMonth = new Date();
    const monthString = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}`;

    // Get total spending this month
    const transactions = await Transaction.find({
      userId: req.userId,
      type: 'expense',
      date: {
        $gte: new Date(`${monthString}-01`),
        $lt: new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1),
      },
    });

    const totalSpending = transactions.reduce((sum, tx) => sum + tx.amount, 0);

    // Get budget for this month
    const budget = await Budget.findOne({
      userId: req.userId,
      month: monthString,
    });

    // Get spending by category
    const categorySpending = {};
    transactions.forEach(tx => {
      if (!categorySpending[tx.category]) {
        categorySpending[tx.category] = 0;
      }
      categorySpending[tx.category] += tx.amount;
    });

    // Get recent transactions
    const recentTransactions = await Transaction.find({ userId: req.userId })
      .sort({ date: -1 })
      .limit(10);

    // Get user data
    const user = await User.findById(req.userId);

    res.json({
      success: true,
      dashboard: {
        totalSpending,
        budgetLimit: budget?.monthlyLimit || 0,
        spent: budget?.spent || 0,
        ethBalance: user.ethBalance,
        walletAddress: user.walletAddress,
        categorySpending,
        recentTransactions,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
