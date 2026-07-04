const Transaction = require('../models/Transaction');

// @desc    Get all user-specific transactions
// @route   GET /api/transactions
// @access  Private
const getTransactions = async (req, res) => {
  try {
    const query = { userId: req.user.id };

    // Filter by type (Income/Expense)
    if (req.query.type) {
      query.type = req.query.type;
    }

    // Filter by category
    if (req.query.category) {
      query.category = req.query.category;
    }

    // Filter by date range
    if (req.query.startDate || req.query.endDate) {
      query.date = {};
      if (req.query.startDate) {
        query.date.$gte = new Date(req.query.startDate);
      }
      if (req.query.endDate) {
        // Set end date to end of day
        const end = new Date(req.query.endDate);
        end.setHours(23, 59, 59, 999);
        query.date.$lte = end;
      }
    }

    // Fetch and sort by date descending, then by createdAt descending
    const transactions = await Transaction.find(query).sort({ date: -1, createdAt: -1 });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add a new transaction
// @route   POST /api/transactions
// @access  Private
const addTransaction = async (req, res) => {
  try {
    const { type, category, amount, date, note } = req.body;

    // Validation
    if (!type || !category || !amount || !date) {
      return res.status(400).json({ message: 'Please add all required fields' });
    }

    if (type !== 'Income' && type !== 'Expense') {
      return res.status(400).json({ message: 'Type must be Income or Expense' });
    }

    if (amount <= 0) {
      return res.status(400).json({ message: 'Amount must be greater than zero' });
    }

    const transaction = await Transaction.create({
      userId: req.user.id,
      type,
      category,
      amount: parseFloat(amount),
      date: new Date(date),
      note: note || '',
    });

    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a transaction
// @route   DELETE /api/transactions/:id
// @access  Private
const deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    // Verify transaction owner
    if (transaction.userId.toString() !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized to delete this transaction' });
    }

    await transaction.deleteOne();

    res.json({ id: req.params.id, message: 'Transaction removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get transaction dashboard summary
// @route   GET /api/transactions/summary
// @access  Private
const getTransactionSummary = async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.user.id });

    let totalIncome = 0;
    let totalExpense = 0;
    const categoryMap = {};
    const monthlyMap = {};

    transactions.forEach((tx) => {
      const amount = tx.amount;
      if (tx.type === 'Income') {
        totalIncome += amount;
      } else if (tx.type === 'Expense') {
        totalExpense += amount;

        // Category breakdown (for expenses)
        const cat = tx.category || 'Other';
        categoryMap[cat] = (categoryMap[cat] || 0) + amount;

        // Monthly breakdown (for expenses)
        // Format: YYYY-MM
        const txDate = new Date(tx.date);
        const year = txDate.getFullYear();
        const month = String(txDate.getMonth() + 1).padStart(2, '0');
        const monthKey = `${year}-${month}`;
        monthlyMap[monthKey] = (monthlyMap[monthKey] || 0) + amount;
      }
    });

    // Format category breakdown for charts
    const categoryData = Object.keys(categoryMap).map((name) => ({
      name,
      value: parseFloat(categoryMap[name].toFixed(2)),
    }));

    // Format monthly breakdown for charts (sorted chronologically)
    const monthlyData = Object.keys(monthlyMap)
      .sort()
      .map((monthStr) => {
        // Parse date for readable label e.g. "Jan 2026"
        const [year, month] = monthStr.split('-');
        const dateObj = new Date(parseInt(year), parseInt(month) - 1, 1);
        const label = dateObj.toLocaleString('default', { month: 'short', year: 'numeric' });
        return {
          month: monthStr,
          label,
          amount: parseFloat(monthlyMap[monthStr].toFixed(2)),
        };
      });

    const balance = totalIncome - totalExpense;

    res.json({
      totalIncome: parseFloat(totalIncome.toFixed(2)),
      totalExpense: parseFloat(totalExpense.toFixed(2)),
      balance: parseFloat(balance.toFixed(2)),
      categoryData,
      monthlyData,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getTransactions,
  addTransaction,
  deleteTransaction,
  getTransactionSummary,
};
