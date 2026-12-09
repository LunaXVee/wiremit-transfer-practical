DROP TABLE IF EXISTS transfers;
DROP TABLE IF EXISTS recipients;
DROP TABLE IF EXISTS customers;

CREATE TABLE customers (
    id             SERIAL PRIMARY KEY,
    full_name      TEXT NOT NULL,
    phone_number   TEXT NOT NULL UNIQUE,
    country        TEXT NOT NULL,
    date_of_birth  DATE NOT NULL,
    created_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE recipients (
    id             SERIAL PRIMARY KEY,
    customer_id    INTEGER NOT NULL REFERENCES customers(id),
    full_name TEXT NOT NULL,
    country TEXT NOT NULL,
    method TEXT NOT NULL CHECK (method IN ('CASH_PICKUP', 'MOBILE_MONEY', 'BANK_TRANSFER', 'DEBIT_CARD')),
    account_number TEXT NOT NULL
);

CREATE TABLE transfers (
    id            SERIAL PRIMARY KEY,
    customer_id   INTEGER NOT NULL REFERENCES customers(id),
    recipient_id  INTEGER NOT NULL REFERENCES recipients(id),
    amount_cents  INTEGER NOT NULL CHECK (amount_cents BETWEEN 1000 AND 100000),
    fee_cents     INTEGER NOT NULL CHECK (fee_cents >= 200),
    total_cents   INTEGER NOT NULL,
    status        TEXT NOT NULL DEFAULT 'PENDING' 
                  CHECK (status IN ('PENDING', 'PAID', 'FAILED', 'CANCELLED')),
    created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
    CHECK (total_cents = amount_cents + fee_cents)

);