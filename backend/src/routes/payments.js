const express = require('express');
const router = express.Router();
const database = require('../config/database');

// Get user payments
router.get('/', async (req, res) => {
  try {
    const payments = await database.all(
      `SELECT p.* FROM payments p
       WHERE p.user_id = ?
       ORDER BY p.payment_date DESC`,
      [req.user.id]
    );
    res.json(payments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Make payment
router.post('/', async (req, res) => {
  try {
    const { billing_id, amount, payment_method, transaction_id, notes } = req.body;

    if (!amount || !payment_method) {
      return res.status(400).json({ error: 'Amount and payment method required' });
    }

    // Create payment
    const result = await database.run(
      'INSERT INTO payments (billing_id, user_id, amount, payment_method, transaction_id, notes) VALUES (?, ?, ?, ?, ?, ?)',
      [billing_id || null, req.user.id, amount, payment_method, transaction_id || null, notes || null]
    );

    // Update billing status if linked
    if (billing_id) {
      const billing = await database.get('SELECT * FROM billing WHERE id = ?', [billing_id]);
      if (billing) {
        const newStatus = billing.amount <= amount ? 'paid' : 'partial';
        await database.run(
          'UPDATE billing SET status = ? WHERE id = ?',
          [newStatus, billing_id]
        );
      }
    }

    // Update account balance
    await database.run(
      'UPDATE users SET account_balance = account_balance + ? WHERE id = ?',
      [amount, req.user.id]
    );

    const payment = await database.get('SELECT * FROM payments WHERE id = ?', [result.lastID]);
    res.status(201).json(payment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all payments (admin only)
router.get('/admin/all', async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }

    const payments = await database.all(
      `SELECT p.*, u.email, u.name 
       FROM payments p
       JOIN users u ON p.user_id = u.id
       ORDER BY p.payment_date DESC`
    );
    res.json(payments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
