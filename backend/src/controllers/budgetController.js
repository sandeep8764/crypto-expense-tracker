import Budget from '../models/Budget.js';
import Transaction from '../models/Transaction.js';

export const createBudget = async (req, res) => {
  try {
    const { monthlyLimit, month } = req.body;

    if (!monthlyLimit || !month) {
      return res.status(400).json({ message: 'Please provide monthlyLimit and month' });
    }

    // Check if budget already exists for this month
    const existingBudget = await Budget.findOne({
      userId: req.userId,
      month,
    });

    if (existingBudget) {
      return res.status(400).json({ message: 'Budget already exists for this month' });
    }

    // Calculate spent amount
    const [year, monthNum] = month.split('-');
    const startDate = new Date(year, monthNum - 1, 1);
    const endDate = new Date(year, monthNum, 0, 23, 59, 59);

    const transactions = await Transaction.find({
      userId: req.userId,
      type: 'expense',
      date: { $gte: startDate, $lte: endDate },
    });

    const spent = transactions.reduce((sum, tx) => sum + tx.amount, 0);

    const budget = await Budget.create({
      userId: req.userId,
      monthlyLimit,
      month,
      spent,
    });

    res.status(201).json({
      success: true,
      budget,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBudgets = async (req, res) => {
  try {
    const budgets = await Budget.find({ userId: req.userId }).sort({ month: -1 });

    res.json({
      success: true,
      budgets,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBudgetByMonth = async (req, res) => {
  try {
    const { month } = req.params;

    const budget = await Budget.findOne({
      userId: req.userId,
      month,
    });

    if (!budget) {
      return res.status(404).json({ message: 'Budget not found for this month' });
    }

    res.json({
      success: true,
      budget,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateBudget = async (req, res) => {
  try {
    const { id } = req.params;
    const { monthlyLimit } = req.body;

    if (!monthlyLimit) {
      return res.status(400).json({ message: 'Please provide monthlyLimit' });
    }

    let budget = await Budget.findById(id);

    if (!budget) {
      return res.status(404).json({ message: 'Budget not found' });
    }

    if (budget.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to update this budget' });
    }

    budget = await Budget.findByIdAndUpdate(
      id,
      { monthlyLimit },
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      budget,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteBudget = async (req, res) => {
  try {
    const { id } = req.params;

    const budget = await Budget.findById(id);

    if (!budget) {
      return res.status(404).json({ message: 'Budget not found' });
    }

    if (budget.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to delete this budget' });
    }

    await Budget.findByIdAndDelete(id);

    res.json({
      success: true,
      message: 'Budget deleted successfully',
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCurrentMonthBudget = async (req, res) => {
  try {
    const now = new Date();
    const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

    let budget = await Budget.findOne({
      userId: req.userId,
      month,
    });

    if (!budget) {
      // Calculate spent for current month
      const startDate = new Date(now.getFullYear(), now.getMonth(), 1);
      const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

      const transactions = await Transaction.find({
        userId: req.userId,
        type: 'expense',
        date: { $gte: startDate, $lte: endDate },
      });

      const spent = transactions.reduce((sum, tx) => sum + tx.amount, 0);

      budget = await Budget.create({
        userId: req.userId,
        monthlyLimit: 0,
        month,
        spent,
      });
    }

    const percentageSpent = budget.monthlyLimit > 0 
      ? Math.round((budget.spent / budget.monthlyLimit) * 100) 
      : 0;

    res.json({
      success: true,
      budget: {
        ...budget.toObject(),
        percentageSpent,
        remaining: Math.max(0, budget.monthlyLimit - budget.spent),
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
