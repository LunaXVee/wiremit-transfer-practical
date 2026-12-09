INSERT INTO customers (full_name, phone_number, country, date_of_birth) VALUES
    ('Opha Manawi', '+4477256256', 'United Kingdom', '2001-07-03'),
    ('Tadiwa Wandipa', '+4477616123', 'United Kingdom', '1999-05-14'),
    ('Dave Peters', '+4477990030', 'United Kingdom', '1987-01-03'),
    ('Chipo Molawi', '+4477010123', 'United Kingdom', '2000-08-04');

INSERT INTO recipients (customer_id, full_name, country, method, account_number) VALUES
    (1, 'Tamani Manawi', 'Egypt', 'CASH_PICKUP', '3367878780'),
    (3, 'Samantha Falls', 'Zimbabwe', 'MOBILE_MONEY', '+26378508522'),
    (3, 'Alec Peters', 'Zimbabwe', 'MOBILE_MONEY', '+263787882133'),
    (4, 'Friya Molawi', 'Botswana', 'DEBIT_CARD', 'tok_demo_4821');

INSERT INTO transfers (customer_id, recipient_id, amount_cents, fee_cents, total_cents, status, created_at) VALUES
    (1, 1,   5000,  200,   5200, 'PENDING',   now() - interval '3 hours'),
    (4, 4,  10000,  300,  10300, 'PENDING',   now() - interval '5 hours'),
    (3, 3,   6667,  200,   6867, 'PENDING',   now() - interval '10 minutes'),
    (3, 2,  20000,  600,  20600, 'PAID',      now() - interval '2 days'),
    (1, 1, 100000, 3000, 103000, 'PAID',      now() - interval '5 days'),
    (4, 4,   1000,  200,   1200, 'FAILED',    now() - interval '1 day'),
    (3, 3,   7500,  225,   7725, 'FAILED',    now() - interval '12 hours'),
    (3, 2,  15000,  450,  15450, 'CANCELLED', now() - interval '6 days'),
    (1, 1,  25000,  750,  25750, 'PAID',      now() - interval '40 days'),
    (4, 4,  30000,  900,  30900, 'PAID',      now() - interval '45 days');