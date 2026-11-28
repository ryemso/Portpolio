-- Newly authored SQL practice using synthetic Olist-style records.
-- SQLite. Not historical project execution or production data.
CREATE TABLE customers(customer_id TEXT PRIMARY KEY, customer_unique_id TEXT);
CREATE TABLE orders(order_id TEXT PRIMARY KEY, customer_id TEXT, purchased_at TEXT);
CREATE TABLE items(order_id TEXT, item_id INTEGER, price REAL);
CREATE TABLE payments(order_id TEXT, payment_id INTEGER, amount REAL);
INSERT INTO customers VALUES ('c1','u1'),('c2','u1'),('c3','u2');
INSERT INTO orders VALUES ('o1','c1','2025-01-01'),('o2','c2','2025-02-01'),('o3','c3','2025-02-02');
INSERT INTO items VALUES ('o1',1,10),('o1',2,20),('o2',1,15),('o3',1,40);
INSERT INTO payments VALUES ('o1',1,12),('o1',2,18),('o2',1,15),('o3',1,40);
-- Aggregate each child table before joining to prevent fan-out.
WITH i AS (SELECT order_id,SUM(price) AS item_total FROM items GROUP BY order_id),
p AS (SELECT order_id,SUM(amount) AS payment_total FROM payments GROUP BY order_id)
SELECT o.order_id,i.item_total,p.payment_total FROM orders o LEFT JOIN i USING(order_id) LEFT JOIN p USING(order_id);
-- Repeat-customer share across the observation window.
WITH counts AS (SELECT c.customer_unique_id, COUNT(DISTINCT o.order_id) AS n
FROM orders o JOIN customers c USING(customer_id) GROUP BY c.customer_unique_id)
SELECT AVG(CASE WHEN n>1 THEN 1.0 ELSE 0.0 END) AS repeat_share FROM counts;
-- Monthly change using a window function.
WITH monthly AS (SELECT substr(purchased_at,1,7) AS month,COUNT(*) AS n FROM orders GROUP BY 1),
lagged AS (SELECT *,LAG(n) OVER(ORDER BY month) AS prev_n FROM monthly)
SELECT month,n,1.0*(n-prev_n)/NULLIF(prev_n,0) AS mom_growth FROM lagged;
