-- (A) List the PENDING transfers older than 1 hour, with customer and recipient names
SELECT t.id,
       c.full_name AS customer_name,
       r.full_name AS recipient_name,
       t.amount_cents,
       t.created_at
FROM transfers t
JOIN customers c  ON c.id = t.customer_id
JOIN recipients r ON r.id = t.recipient_id
WHERE t.status = 'PENDING'
  AND t.created_at < now() - interval '1 hour'
ORDER BY t.created_at;


-- (B) Total amount and fees for each customer this month, highest first
SELECT c.full_name,
       SUM(t.amount_cents) AS total_amount_cents,
       SUM(t.fee_cents) AS total_fee_cents
FROM transfers t
JOIN customers c ON c.id = t.customer_id
WHERE t.created_at >= date_trunc('month', now())
GROUP BY c.id, c.full_name
ORDER BY total_amount_cents DESC;


-- (C) Customers who have never sent anything
SELECT c.id, c.full_name
FROM customers c
LEFT JOIN transfers t ON t.customer_id = c.id
WHERE t.id IS NULL;