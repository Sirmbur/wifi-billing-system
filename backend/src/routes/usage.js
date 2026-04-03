const express = require('express');
const router = express.Router();
const database = require('../config/database');

// Get user usage statistics
router.get('/', async (req, res) => {
  try {
    const usage = await database.all(
      `SELECT * FROM usage 
       WHERE user_id = ?
       ORDER BY session_start DESC
       LIMIT 100`,
      [req.user.id]
    );

    // Calculate aggregate
    const stats = await database.get(
      `SELECT 
        SUM(data_used) as total_data,
        AVG(download_speed) as avg_download,
        AVG(upload_speed) as avg_upload,
        COUNT(*) as session_count
       FROM usage 
       WHERE user_id = ?`,
      [req.user.id]
    );

    res.json({ usage, stats });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Record usage session
router.post('/session', async (req, res) => {
  try {
    const { subscription_id, data_used, download_speed, upload_speed, session_start, session_end } = req.body;

    if (!subscription_id) {
      return res.status(400).json({ error: 'Subscription ID required' });
    }

    const result = await database.run(
      'INSERT INTO usage (user_id, subscription_id, data_used, download_speed, upload_speed, session_start, session_end) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [req.user.id, subscription_id, data_used || 0, download_speed, upload_speed, session_start, session_end]
    );

    const session = await database.get('SELECT * FROM usage WHERE id = ?', [result.lastID]);
    res.status(201).json(session);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get usage statistics (admin only)
router.get('/admin/stats', async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }

    const stats = await database.all(
      `SELECT 
        u.id, u.email, u.name,
        SUM(us.data_used) as total_data,
        COUNT(DISTINCT us.id) as session_count,
        AVG(us.download_speed) as avg_download
       FROM users u
       LEFT JOIN usage us ON u.id = us.user_id
       GROUP BY u.id
       ORDER BY total_data DESC`
    );

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
