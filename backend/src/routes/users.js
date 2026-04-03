const express = require('express');
const router = express.Router();
const database = require('../config/database');

// Get current user profile
router.get('/profile', async (req, res) => {
  try {
    const user = await database.get(
      'SELECT id, email, name, phone, address, role, status, subscription_plan_id, account_balance, created_at FROM users WHERE id = ?',
      [req.user.id]
    );
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all users (admin only)
router.get('/', async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }

    const users = await database.all(
      'SELECT id, email, name, phone, role, status, subscription_plan_id, account_balance, created_at FROM users'
    );
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update user profile
router.put('/profile', async (req, res) => {
  try {
    const { name, phone, address } = req.body;
    
    await database.run(
      'UPDATE users SET name = ?, phone = ?, address = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [name, phone, address, req.user.id]
    );

    const user = await database.get('SELECT id, email, name, phone, address, role FROM users WHERE id = ?', [req.user.id]);
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user subscriptions
router.get('/subscriptions', async (req, res) => {
  try {
    const subscriptions = await database.all(
      `SELECT s.*, p.name, p.price, p.bandwidth_limit 
       FROM subscriptions s
       JOIN plans p ON s.plan_id = p.id
       WHERE s.user_id = ?
       ORDER BY s.start_date DESC`,
      [req.user.id]
    );
    res.json(subscriptions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
