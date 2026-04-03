const express = require('express');
const router = express.Router();
const database = require('../config/database');

// Get user billing history
router.get('/', async (req, res) => {
  try {
    const billing = await database.all(
      `SELECT b.*, p.name as plan_name 
       FROM billing b
       LEFT JOIN plans p ON b.subscription_id = (SELECT plan_id FROM subscriptions WHERE id = b.subscription_id)
       WHERE b.user_id = ?
       ORDER BY b.billing_date DESC`,
      [req.user.id]
    );
    res.json(billing);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get billing by ID
router.get('/:id', async (req, res) => {
  try {
    const billing = await database.get(
      'SELECT * FROM billing WHERE id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    );
    if (!billing) {
      return res.status(404).json({ error: 'Billing record not found' });
    }
    res.json(billing);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create billing (admin only)
router.post('/', async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }

    const { user_id, subscription_id, amount, description } = req.body;

    if (!user_id || !amount) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const billingDate = new Date().toISOString();
    const dueDate = new Date(new Date().setDate(new Date().getDate() + 30)).toISOString();

    const result = await database.run(
      'INSERT INTO billing (user_id, subscription_id, amount, billing_date, due_date, description) VALUES (?, ?, ?, ?, ?, ?)',
      [user_id, subscription_id, amount, billingDate, dueDate, description || 'Monthly subscription']
    );

    const billing = await database.get('SELECT * FROM billing WHERE id = ?', [result.lastID]);
    res.status(201).json(billing);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update billing status
router.put('/:id', async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }

    const { status, description } = req.body;

    await database.run(
      'UPDATE billing SET status = ?, description = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [status, description, req.params.id]
    );

    const billing = await database.get('SELECT * FROM billing WHERE id = ?', [req.params.id]);
    res.json(billing);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all billings (admin only)
router.get('/admin/all', async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }

    const billings = await database.all(
      `SELECT b.*, u.email, u.name 
       FROM billing b
       JOIN users u ON b.user_id = u.id
       ORDER BY b.billing_date DESC`
    );
    res.json(billings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
