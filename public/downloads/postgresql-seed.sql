-- Use only in a new learning_db database.
CREATE TABLE customers (
  id integer PRIMARY KEY,
  name text NOT NULL
);
CREATE TABLE orders (
  id integer PRIMARY KEY,
  customer_id integer NOT NULL REFERENCES customers(id),
  amount numeric(10,2) NOT NULL CHECK (amount >= 0),
  status text NOT NULL
);
INSERT INTO customers VALUES (1,'Ana'),(2,'Gio'),(3,'Nino');
INSERT INTO orders VALUES
  (1,1,50,'paid'),(2,1,80,'pending'),(3,2,120,'paid');
SELECT count(*) FROM orders;
