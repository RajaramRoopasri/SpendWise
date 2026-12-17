const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  addTransaction,
  getTransactions,
  getTransactionById,
  updateTransaction,
  deleteTransaction,
} = require("../controllers/transactionController");

// All routes below require login
router.use(protect);

// Add transaction
router.post("/", addTransaction);

// Get all transactions
router.get("/", getTransactions);

// Get one transaction by ID
router.get("/:id", getTransactionById);

// Update transaction
router.put("/:id", updateTransaction);

// Delete transaction
router.delete("/:id", deleteTransaction);

module.exports = router;