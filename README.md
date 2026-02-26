In give repo backend code and froentend code merge in one repo only.
Froentend files name: api.service.ts,app.component.ts,app.components.ts,app.config.ts,app.rotes.ts,category.component.html,category.component.ts,package-lock.json
package.json,product.component.html,product.component.js
BackendFile:server.js

Database:
mysql> create database machine_test_db;
Query OK, 1 row affected (48.432 sec)

mysql> use machine_test_db;
Database changed
mysql> create table categories(
    -> id int auto_increment primary key,
    -> categoryName varchar(255) not null,
    -> createdAt datetime,
    -> updatedAt datetime);
Query OK, 0 rows affected (2.157 sec)

mysql> CREATE TABLE Products (
    ->     id INT AUTO_INCREMENT PRIMARY KEY,
    ->     productName VARCHAR(255) NOT NULL,
    ->     categoryId INT,
    ->     createdAt DATETIME,
    ->     updatedAt DATETIME,
    ->     FOREIGN KEY (categoryId) REFERENCES Categories(id) ON DELETE CASCADE
    -> );
Query OK, 0 rows affected (1.016 sec)

mysql> INSERT INTO Categories (categoryName, createdAt, updatedAt) VALUES
    -> ('Electronics', NOW(), NOW()),
    -> ('Furniture', NOW(), NOW()),
    -> ('Clothing', NOW(), NOW()),
    -> ('Home Appliances', NOW(), NOW()),
    -> ('Books', NOW(), NOW()),
    -> ('Toys', NOW(), NOW()),
    -> ('Sports Equipment', NOW(), NOW()),
    -> ('Beauty Products', NOW(), NOW()),
    -> ('Automotive', NOW(), NOW()),
    -> ('Groceries', NOW(), NOW()),
    -> ('Office Supplies', NOW(), NOW()),
    -> ('Pet Supplies', NOW(), NOW()),
    -> ('Garden & Outdoor', NOW(), NOW()),
    -> ('Footwear', NOW(), NOW()),
    -> ('Jewelry', NOW(), NOW());
Query OK, 15 rows affected (2.753 sec)
Records: 15  Duplicates: 0  Warnings: 0

mysql> select * from Categories;
+----+------------------+---------------------+---------------------+
| id | categoryName     | createdAt           | updatedAt           |
+----+------------------+---------------------+---------------------+
|  1 | Electronics      | 2026-02-26 14:41:18 | 2026-02-26 14:41:18 |
|  2 | Furniture        | 2026-02-26 14:41:18 | 2026-02-26 14:41:18 |
|  3 | Clothing         | 2026-02-26 14:41:18 | 2026-02-26 14:41:18 |
|  4 | Home Appliances  | 2026-02-26 14:41:18 | 2026-02-26 14:41:18 |
|  5 | Books            | 2026-02-26 14:41:18 | 2026-02-26 14:41:18 |
|  6 | Toys             | 2026-02-26 14:41:18 | 2026-02-26 14:41:18 |
|  7 | Sports Equipment | 2026-02-26 14:41:18 | 2026-02-26 14:41:18 |
|  8 | Beauty Products  | 2026-02-26 14:41:18 | 2026-02-26 14:41:18 |
|  9 | Automotive       | 2026-02-26 14:41:18 | 2026-02-26 14:41:18 |
| 10 | Groceries        | 2026-02-26 14:41:18 | 2026-02-26 14:41:18 |
| 11 | Office Supplies  | 2026-02-26 14:41:18 | 2026-02-26 14:41:18 |
| 12 | Pet Supplies     | 2026-02-26 14:41:18 | 2026-02-26 14:41:18 |
| 13 | Garden & Outdoor | 2026-02-26 14:41:18 | 2026-02-26 14:41:18 |
| 14 | Footwear         | 2026-02-26 14:41:18 | 2026-02-26 14:41:18 |
| 15 | Jewelry          | 2026-02-26 14:41:18 | 2026-02-26 14:41:18 |
+----+------------------+---------------------+---------------------+
15 rows in set (0.102 sec)

mysql> INSERT INTO Products (productName, categoryId, createdAt, updatedAt) VALUES
    -> ('Smartphone x10', 1, NOW(), NOW()),
    -> ('Ergonomic Office Chair', 2, NOW(), NOW()),
    -> ('Cotton T-Shirt', 3, NOW(), NOW()),
    -> ('Microwave Oven', 4, NOW(), NOW()),
    -> ('Javascript Programming Guide', 5, NOW(), NOW()),
    -> ('Building Blocks Set', 6, NOW(), NOW()),
    -> ('Yoga Mat', 7, NOW(), NOW()),
    -> ('Hydrating Face Cream', 8, NOW(), NOW()),
    -> ('Engine Oil 5W-30', 9, NOW(), NOW()),
    -> ('Organic Green Tea', 10, NOW(), NOW()),
    -> ('Wireless Mouse', 1, NOW(), NOW()),
    -> ('Oak Dining Table', 2, NOW(), NOW()),
    -> ('Running Shoes', 14, NOW(), NOW()),
    -> ('Garden Hose 50ft', 13, NOW(), NOW()),
    -> ('Silver Necklace', 15, NOW(), NOW());
Query OK, 15 rows affected (0.722 sec)
Records: 15  Duplicates: 0  Warnings: 0

mysql> select * from products;
+----+------------------------------+------------+---------------------+---------------------+
| id | productName                  | categoryId | createdAt           | updatedAt           |
+----+------------------------------+------------+---------------------+---------------------+
|  1 | Smartphone x10               |          1 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
|  2 | Ergonomic Office Chair       |          2 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
|  3 | Cotton T-Shirt               |          3 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
|  4 | Microwave Oven               |          4 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
|  5 | Javascript Programming Guide |          5 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
|  6 | Building Blocks Set          |          6 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
|  7 | Yoga Mat                     |          7 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
|  8 | Hydrating Face Cream         |          8 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
|  9 | Engine Oil 5W-30             |          9 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
| 10 | Organic Green Tea            |         10 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
| 11 | Wireless Mouse               |          1 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
| 12 | Oak Dining Table             |          2 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
| 13 | Running Shoes                |         14 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
| 14 | Garden Hose 50ft             |         13 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
| 15 | Silver Necklace              |         15 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
+----+------------------------------+------------+---------------------+---------------------+
15 rows in set (0.027 sec)

mysql> select * from products;
+----+------------------------------+------------+---------------------+---------------------+
| id | productName                  | categoryId | createdAt           | updatedAt           |
+----+------------------------------+------------+---------------------+---------------------+
|  1 | Smartphone x10               |          1 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
|  2 | Ergonomic Office Chair       |          2 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
|  3 | Cotton T-Shirt               |          3 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
|  4 | Microwave Oven               |          4 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
|  5 | Javascript Programming Guide |          5 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
|  6 | Building Blocks Set          |          6 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
|  7 | Yoga Mat                     |          7 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
|  8 | Hydrating Face Cream         |          8 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
|  9 | Engine Oil 5W-30             |          9 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
| 10 | Organic Green Tea            |         10 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
| 11 | Wireless Mouse               |          1 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
| 12 | Oak Dining Table             |          2 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
| 13 | Running Shoes                |         14 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
| 14 | Garden Hose 50ft             |         13 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
| 15 | Silver Necklace              |         15 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
| 16 | amul icecream                |         16 | 2026-02-26 09:53:38 | 2026-02-26 09:53:38 |
+----+------------------------------+------------+---------------------+---------------------+
16 rows in set (0.271 sec)

mysql> select * from Products;
+----+------------------------------+------------+---------------------+---------------------+
| id | productName                  | categoryId | createdAt           | updatedAt           |
+----+------------------------------+------------+---------------------+---------------------+
|  1 | Smartphone x10               |          1 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
|  2 | Ergonomic Office Chair       |          2 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
|  3 | Cotton T-Shirt               |          3 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
|  4 | Microwave Oven               |          4 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
|  5 | Javascript Programming Guide |          5 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
|  6 | Building Blocks Set          |          6 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
|  7 | Yoga Mat                     |          7 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
|  8 | Hydrating Face Cream         |          8 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
|  9 | Engine Oil 5W-30             |          9 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
| 10 | Organic Green Tea            |         10 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
| 11 | Wireless Mouse               |          1 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
| 12 | Oak Dining Table             |          2 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
| 13 | Running Shoes                |         14 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
| 14 | Garden Hose 50ft             |         13 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
| 15 | Silver Necklace              |         15 | 2026-02-26 14:42:02 | 2026-02-26 14:42:02 |
| 16 | amul icecream                |         16 | 2026-02-26 09:53:38 | 2026-02-26 09:53:38 |
+----+------------------------------+------------+---------------------+---------------------+
16 rows in set (0.022 sec)
