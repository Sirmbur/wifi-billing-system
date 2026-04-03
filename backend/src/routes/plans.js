const express = require('express');
const router = express.Router();
const database = require('../config/database');

// Get all plans
router.get('/', async (req, res) => {
  try {
    const plans = await database.all(
      'SELECT * FROM plans WHERE is_active = 1 ORDER BY price ASC'
    );
    res.json(plans);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get plan by ID
router.get('/:id', async (req, res) => {
  try {
    const plan = await database.get('SELECT * FROM plans WHERE id = ?', [req.params.id]);
    if (!plan) {
      return res.status(404).json({ error: 'Plan not found' });
    }
    res.json(plan);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create plan (admin only)
router.post('/', async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }

    const { name, description, bandwidth_limit, speed_limit, price, billing_cycle, features } = req.body;

    if (!name || !price) {
      return res.status(400).json({ error: 'Name and price are required' });
    }

    const result = await database.run(
      'INSERT INTO plans (name, description, bandwidth_limit, speed_limit, price, billing_cycle, features) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [name, description, bandwidth_limit, speed_limit, price, billing_cycle || 'monthly', JSON.stringify(features || [])]
    );

    const plan = await database.get('SELECT * FROM plans WHERE id = ?', [result.lastID]);
    res.status(201).json(plan);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update plan (admin only)
router.put('/:id', async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }

    const { name, description, bandwidth_limit, speed_limit, price, billing_cycle, is_active } = req.body;

    await database.run(
      'UPDATE plans SET name = ?, description = ?, bandwidth_limit = ?, speed_limit = ?, price = ?, billing_cycle = ?, is_active = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [name, description, bandwidth_limit, speed_limit, price, billing_cycle, is_active, req.params.id]
    );

    const plan = await database.get('SELECT * FROM plans WHERE id = ?', [req.params.id]);
    res.json(plan);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Subscribe to plan
router.post('/:id/subscribe', async (req, res) => {
  try {
    const plan = await database.get('SELECT * FROM plans WHERE id = ?', [req.params.id]);
    if (!plan) {
      return res.status(404).json({ error: 'Plan not found' });
    }

    const startDate = new Date().toISOString();
    const endDate = new Date(new Date().setMonth(new Date().getMonth() + 1)).toISOString();

    const result = await database.run(
      'INSERT INTO subscriptions (user_id, plan_id, start_date, end_date) VALUES (?, ?, ?, ?)',
      [req.user.id, req.params.id, startDate, endDate]
    );

    // Update user's subscription plan
    await database.run(
      'UPDATE users SET subscription_plan_id = ? WHERE id = ?',
      [req.params.id, req.user.id]
    );

    const subscription = await database.get(
      'SELECT * FROM subscriptions WHERE id = ?',
      [result.lastID]
    );

    res.status(201).json(subscription);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
