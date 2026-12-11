const request = require('supertest');
const app = require('../src/app');
const pool = require('../src/db');

// Close the database connections when all tests finish
afterAll(() => pool.end());

//Prove the API and database are connected.
test('GET /health returns ok', async () => {
  const res = await request(app).get('/health');
  expect(res.status).toBe(200);
  expect(res.body).toEqual({ status: 'ok' });
});

//Prove fee function with a good transfer $100
test('POST /transfers creates a PENDING transfer with the right fee', async () => {
  const res = await request(app).post('/transfers').send({ customerId: 1, recipientId: 1, amount: 100 });
  expect(res.status).toBe(201);
  expect(res.body.status).toBe('PENDING');
  expect(res.body.fee_cents).toBe(300);
  expect(res.body.total_cents).toBe(10300);
});

//Invalid input test where amount is too small <$10
test('POST /transfers rejects an amount below $10', async () => {
  const res = await request(app).post('/transfers').send({ customerId: 1, recipientId: 1, amount: 5 });
  expect(res.status).toBe(400);
});

//Security test so you can't send to the wrong reciepient
test("POST /transfers rejects another customer's recipient", async () => {
  const res = await request(app).post('/transfers').send({ customerId: 1, recipientId: 2, amount: 50 });
  expect(res.status).toBe(400);
});

//Proves you cannot retrieve a transfer that doesn't exist 
test('GET /transfers/:id returns 404 for an unknown transfer', async () => {
  const res = await request(app).get('/transfers/999999');
  expect(res.status).toBe(404);
});

//Testing the cancel function by canceling twice
test('PATCH cancel works once, then returns 409', async () => {
  const created = await request(app).post('/transfers').send({ customerId: 1, recipientId: 1, amount: 50 });
  const id = created.body.id;

  const first = await request(app).patch(`/transfers/${id}/cancel`);
  expect(first.status).toBe(200);
  expect(first.body.status).toBe('CANCELLED');

  const second = await request(app).patch(`/transfers/${id}/cancel`);
  expect(second.status).toBe(409);
});