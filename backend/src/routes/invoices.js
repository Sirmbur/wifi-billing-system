const express = require('express');
const router = express.Router();
const database = require('../config/database');

/**
 * Generate invoice PDF for a billing record
 * POST /invoices/generate
 */
router.post('/generate', async (req, res) => {
  try {
    const { billing_id } = req.body;

    if (!billing_id) {
      return res.status(400).json({ error: 'Billing ID required' });
    }

    // Check authorization
    const billing = await database.get(
      'SELECT * FROM billing WHERE id = ? AND user_id = ?',
      [billing_id, req.user.id]
    );

    if (!billing) {
      return res.status(404).json({ error: 'Billing record not found' });
    }

    // Check if invoice already exists
    let invoice = await database.get(
      'SELECT * FROM invoices WHERE billing_id = ?',
      [billing_id]
    );

    if (!invoice) {
      // Generate invoice number
      const lastInvoice = await database.get(
        'SELECT invoice_number FROM invoices ORDER BY id DESC LIMIT 1'
      );
      const nextNumber = lastInvoice 
        ? parseInt(lastInvoice.invoice_number.split('-')[1]) + 1 
        : 1001;
      const invoiceNumber = `INV-${nextNumber}`;

      // Create invoice
      const result = await database.run(
        'INSERT INTO invoices (billing_id, user_id, invoice_number, amount, due_date, status) VALUES (?, ?, ?, ?, ?, ?)',
        [billing_id, req.user.id, invoiceNumber, billing.amount, billing.due_date, 'draft']
      );

      invoice = await database.get('SELECT * FROM invoices WHERE id = ?', [result.lastID]);
    }

    res.json(invoice);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * Get user invoices
 * GET /invoices
 */
router.get('/', async (req, res) => {
  try {
    const invoices = await database.all(
      'SELECT * FROM invoices WHERE user_id = ? ORDER BY issue_date DESC',
      [req.user.id]
    );
    res.json(invoices);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * Get invoice details
 * GET /invoices/:id
 */
router.get('/:id', async (req, res) => {
  try {
    const invoice = await database.get(
      `SELECT i.*, b.description, b.billing_date
       FROM invoices i
       JOIN billing b ON i.billing_id = b.id
       WHERE i.id = ? AND i.user_id = ?`,
      [req.params.id, req.user.id]
    );

    if (!invoice) {
      return res.status(404).json({ error: 'Invoice not found' });
    }

    res.json(invoice);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
