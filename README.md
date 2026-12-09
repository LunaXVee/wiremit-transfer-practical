# wiremit-transfer-practical
Building a simple money transfer service for customers 

## Focus area

## Database structure
- `db/schema.sql`: all the tables and their rules (customers, recipients, transfers)
- `db/sample_data.sql`: sample data for customers, recipients and transfers
- `db/queries.sql`: the three queries that needed answering

## My Assumptions
- Money is stored as cents (USD 10 = 1000 cents) for easy calculations and so that the amounts are always exact, with no rounding errors which comes with decimals
- Similar to the original website, Customers can send from the United Kingdom while recipients can be in several countries
- Account Number depends on the Method. For DEBIT_CARD it stores a payment processor token, never a card number for privacy and security.
- Query (B) counts all attempted transfers, no matter their status. This means it shows customer activity NOT revenue.

## Other notes
 I developed using GitHub Codespaces, because my 2017 Intel MacBook's macOS is too old for Docker Desktop. I also used a playground repo for my database so i could learn some of the concepts I had forgotten, then committed the finished files here step by step once i was certain they made sense. 