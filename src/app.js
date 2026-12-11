const express = require('express');
const pool = require('./db');
const { calculateFee } = require('./fixed_fee');

const app = express();
app.use(express.json());

//GET /health: Returns {"status": "ok"}, and an error if the database can't be reached.
app.get('/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok' });
  } catch (err) {
    res.status(503).json({ status: 'error', message: 'Database can not be reached' });
  }
});

//GET /transfers/{id}: Returns one transfer, or 404 if it doesn't exist.
app.get('/transfers/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ error: 'Transfer id must be a positive whole number' });
  }

  const result = await pool.query('SELECT * FROM transfers WHERE id = $1', [id]);

  if (result.rows.length === 0) {
    return res.status(404).json({ error: 'Transfer not found' });
  }
  res.json(result.rows[0]);
});

//POST /transfers:
/* Body: customerId, recipientId, amount. 
   Checks that the customer exists, the recipient belongs to that customer, and the amount is between 10 and 1,000.
   Calculates the fee and total, saves the transfer as PENDING, and returns it with status 201. 
   Returns 400 with a clear message for invalid input.   */

app.post('/transfers', async (req, res) => {
  const { customerId, recipientId, amount } = req.body ?? {};

  // 1. Check the input is the right shape
  if (!Number.isInteger(customerId) || !Number.isInteger(recipientId)) {
    return res.status(400).json({ error: 'customerId and recipientId must be whole numbers' });
  }
  if (typeof amount !== 'number' || amount < 10 || amount > 1000) {
    return res.status(400).json({ error: 'amount must be a number between 10 and 1000 (USD)' });
  }

  // 2. Check the customer exists
  const customer = await pool.query('SELECT id FROM customers WHERE id = $1', [customerId]);
  if (customer.rows.length === 0) {
    return res.status(400).json({ error: 'Customer does not exist' });
  }

  // 3. Check the recipient belongs to this customer
  const recipient = await pool.query(
    'SELECT id FROM recipients WHERE id = $1 AND customer_id = $2',
    [recipientId, customerId]
  );
  if (recipient.rows.length === 0) {
    return res.status(400).json({ error: 'Recipient does not belong to this customer' });
  }

  // 4. Work out the money in cents and save it as PENDING
  const amountCents = Math.round(amount * 100);
  const feeCents = calculateFee(amountCents);
  const totalCents = amountCents + feeCents;

  const result = await pool.query(
    `INSERT INTO transfers (customer_id, recipient_id, amount_cents, fee_cents, total_cents)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [customerId, recipientId, amountCents, feeCents, totalCents]
  );
  res.status(201).json(result.rows[0]);
});

module.exports = app;