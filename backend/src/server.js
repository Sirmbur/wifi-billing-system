require('dotenv').config();
const express = require('express');
const cors = require('cors');
const database = require('./config/database');
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const planRoutes = require('./routes/plans');
const billingRoutes = require('./routes/billing');
const paymentRoutes = require('./routes/payments');
const usageRoutes = require('./routes/usage');
const invoiceRoutes = require('./routes/invoices');
const authMiddleware = require('./middleware/auth');

const app = express();

// Middleware
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:3000' }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Initialize database
database.init();

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', authMiddleware, userRoutes);
app.use('/api/plans', authMiddleware, planRoutes);
app.use('/api/billing', authMiddleware, billingRoutes);
app.use('/api/payments', authMiddleware, paymentRoutes);
app.use('/api/usage', authMiddleware, usageRoutes);
app.use('/api/invoices', authMiddleware, invoiceRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error'
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`WiFi Billing API running on port ${PORT}`);
});
