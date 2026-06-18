import Transaction from '../models/Transaction.js';
import Budget from '../models/Budget.js';

export const createTransaction = async (req, res) => {
  try {
    const { amount, category, description, type, date } = req.body;

    if (!amount || !category) {
      return res.status(400).json({ message: 'Please provide amount and category' });
    }

    const transaction = await Transaction.create({
      userId: req.userId,
      amount,
      category,
      description,
      type: type || 'expense',
      date: date || new Date(),
    });

    // Update budget spent amount if expense
    if (type === 'expense' || !type) {
      const currentMonth = new Date(transaction.date);
      const monthString = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}`;

      await Budget.findOneAndUpdate(
        { userId: req.userId, month: monthString },
        { $inc: { spent: amount } },
        { new: true }
      );
    }

    res.status(201).json({
      success: true,
      transaction,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTransactions = async (req, res) => {
  try {
    const { category, startDate, endDate, page = 1, limit = 20 } = req.query;
    
    let query = { userId: req.userId };

    if (category) {
      query.category = category;
    }

    if (startDate || endDate) {
      query.date = {};
      if (startDate) {
        query.date.$gte = new Date(startDate);
      }
      if (endDate) {
        query.date.$lte = new Date(endDate);
      }
    }

    const skip = (page - 1) * limit;

    const transactions = await Transaction.find(query)
      .sort({ date: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Transaction.countDocuments(query);

    res.json({
      success: true,
      transactions,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    if (transaction.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to access this transaction' });
    }

    res.json({
      success: true,
      transaction,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateTransaction = async (req, res) => {
  try {
    let transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    if (transaction.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to update this transaction' });
    }

    const oldAmount = transaction.amount;
    const { amount, category, description, type, date } = req.body;

    transaction = await Transaction.findByIdAndUpdate(
      req.params.id,
      {
        amount: amount || transaction.amount,
        category: category || transaction.category,
        description: description || transaction.description,
        type: type || transaction.type,
        date: date || transaction.date,
      },
      { new: true, runValidators: true }
    );

    // Update budget if amount changed
    if (amount && amount !== oldAmount) {
      const currentMonth = new Date(transaction.date);
      const monthString = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}`;
      const amountDifference = amount - oldAmount;

      await Budget.findOneAndUpdate(
        { userId: req.userId, month: monthString },
        { $inc: { spent: amountDifference } },
        { new: true }
      );
    }

    res.json({
      success: true,
      transaction,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    if (transaction.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to delete this transaction' });
    }

    // Update budget
    if (transaction.type === 'expense') {
      const currentMonth = new Date(transaction.date);
      const monthString = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}`;

      await Budget.findOneAndUpdate(
        { userId: req.userId, month: monthString },
        { $inc: { spent: -transaction.amount } },
        { new: true }
      );
    }

    await Transaction.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Transaction deleted successfully',
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMonthlyStats = async (req, res) => {
  try {
    const { month } = req.query;
    
    let startDate, endDate;

    if (month) {
      const [year, monthNum] = month.split('-');
      startDate = new Date(year, monthNum - 1, 1);
      endDate = new Date(year, monthNum, 0, 23, 59, 59);
    } else {
      const today = new Date();
      startDate = new Date(today.getFullYear(), today.getMonth(), 1);
      endDate = new Date(today.getFullYear(), today.getMonth() + 1, 0, 23, 59, 59);
    }

    const transactions = await Transaction.find({
      userId: req.userId,
      date: { $gte: startDate, $lte: endDate },
    });

    const categoryStats = {};
    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(tx => {
      if (tx.type === 'income') {
        totalIncome += tx.amount;
      } else {
        totalExpense += tx.amount;
        if (!categoryStats[tx.category]) {
          categoryStats[tx.category] = 0;
        }
        categoryStats[tx.category] += tx.amount;
      }
    });

    res.json({
      success: true,
      stats: {
        totalIncome,
        totalExpense,
        categoryStats,
        transactionCount: transactions.length,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
