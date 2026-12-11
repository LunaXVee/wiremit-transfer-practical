# wiremit-transfer-practical
Building a simple money transfer service for customers 


## How to run the program 
First you need Docker installed.

1. Copy the example settings: `cp .env.example .env`
2. Start the database and API: `docker compose up --build -d`
3. Check it is running: `curl localhost:3000/health` it should return `{"status":"ok"}`
4. Open http://localhost:3000 in a browser to see the fee calculator card

The database is created and filled with my sample data automatically on first start.
To start again from a clean database: `docker compose down -v`, then back to step 2.


# Focus area
Every task works at a basic level. I spent my extra time on the web page,
because I enjoy design and front-end. Open http://localhost:3000
to see a fee calculator card styled after wiremit.com. It calls GET /fees,
which uses the same tested calculateFee function as POST /transfers,
so the price shown always matches what is charged.

## Database structure (Task 1)
- `db/schema.sql`: all the tables and their rules (customers, recipients, transfers)
- `db/sample_data.sql`: sample data for customers, recipients and transfers
- `db/queries.sql`: the three queries that needed answering

## Fee calculation fix (Task 2)
Bugs fixed in the original function:
1. 0.3 is 30%, not 3%
2. fee == 2 compares instead of assigning (fee=2), so the $2.00 minimum never applied
3. round(fee) rounds to rounds to whole dollars instead of cents, so a $4.50 fee becomes $4 as opposed to $5
4. Decimal numbers are floats so can't store money exactly so I work in whole cents instead

## API (Task 3)
These are the API Endpints showing the: Method → Path → What it does

| Method | Path | What It Does |
|---|---|---|
| GET | /health | Checks the API and database are up |
| POST | /transfers | Creates a transfer. Body: `{"customerId": 1, "recipientId": 1, "amount": 50}` (amount in USD) |
| GET | /transfers/:id | Returns one transfer |
| PATCH | /transfers/:id/cancel | Cancels a PENDING transfer (409 if not PENDING) |
| GET | /customers/:id/transfers | Lists a customer's transfers, newest first. Optional `?status=PAID` |
| GET | /fees?amount=100 | Fee preview used by the web page |

## How to run the tests (Task 4)
The API tests use the real database, so start it first.

1. `cp .env.example .env` (if you haven't already)
2. `docker compose up -d db`
3. `npm install`
4. `npm test`

There are 12 tests:
- 6 unit tests for the fee calculation (`test/fee.test.js`), using the cases from the brief plus some boundary checks
- 6 API tests (`test/api.test.js`): health check, creating a transfer, an invalid amount, another customer's recipient, an unknown transfer, and cancelling twice (409)

GitHub Actions runs all tests on every push (`.github/workflows/ci.yml`).

## My Assumptions
- Money is stored as cents (USD 10 = 1000 cents) for easy calculations and so that the amounts are always exact, with no rounding errors which comes with decimals
- Similar to the original website, Customers can send from the United Kingdom while recipients can be in several countries
- Account Number depends on the Method. For DEBIT_CARD it stores a payment processor token, never a card number for privacy and security.
- Query (B) counts all attempted transfers, no matter their status. This means it shows customer activity NOT revenue.

## What I would do next/improve
- Front-End: Connect the "Send Money Now" button so the card creates a real transfer to the database
- Back-End: Check account numbers by method: for instance an EcoCash number must look like a Zimbabwe mobile number, a bank account like a bank account. 

## Other notes
 I developed using GitHub Codespaces, because my 2017 Intel MacBook's macOS is too old for Docker Desktop. I also used a playground repo for my database so i could learn some of the concepts I had forgotten, then committed the finished files here step by step once i was certain they made sense. 