const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  getTransactions,
  addTransaction,
  deleteTransaction,
  getTransactionSummary,
} = require('../controllers/transactionController');

// All routes here are protected and require JWT token
router.use(protect);

router.get('/summary', getTransactionSummary);
router.get('/', getTransactions);
router.post('/', addTransaction);
router.delete('/:id', deleteTransaction);

module.exports = router;
