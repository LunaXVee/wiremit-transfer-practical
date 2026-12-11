const express = require('express');
const pool = require('./db');

const app = express();
app.use(express.json());

//Returns {"status": "ok"}, and an error if the database can't be reached.
app.get('/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok' });
  } catch (err) {
    res.status(503).json({ status: 'error', message: 'Database can not be reached' });
  }
});

//Returns one transfer, or 404 if it doesn't exist.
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

module.exports = app;