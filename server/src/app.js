
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");

const app = express();

// Security middleware
app.use(helmet());

// Allow frontend requests
app.use(
  cors({
    origin: process.env.CLIENT_URL,
  })
);

// Parse JSON requests
app.use(express.json());

// Limit repeated requests
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

// Apply rate limiter only once
app.use(limiter);

// Authentication routes
app.use("/api/auth", require("./routes/authRoutes"));

// Transaction routes
app.use("/api/transactions", require("./routes/transactionRoutes"));

// Test route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "SpendWise API is running!",
  });
});

module.exports = app;
