-- Exercise 1: Customer Order Management

-- 1. Create the database
CREATE DATABASE ShoppingDB;
GO

USE ShoppingDB;
GO

-- 2, 3, 5. Customers table with primary key, NOT NULL and UNIQUE
CREATE TABLE Customers (
    CustomerID   INT PRIMARY KEY,
    CustomerName VARCHAR(50) NOT NULL,
    Email        VARCHAR(100) UNIQUE,
    City         VARCHAR(50)
);

-- 2, 3, 4. Orders table with primary key and foreign key
CREATE TABLE Orders (
    OrderID    INT PRIMARY KEY,
    CustomerID INT NOT NULL,
    OrderDate  DATE NOT NULL,
    Amount     DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (CustomerID) REFERENCES Customers(CustomerID)
);

-- 6. Insert the given records
INSERT INTO Customers (CustomerID, CustomerName, Email, City)
VALUES (1, 'Kiran', 'kiran@example.com', 'Hyderabad'),
       (2, 'Meera', 'meera@example.com', 'Mumbai'),
       (3, 'David', 'david@example.com', 'Bangalore'),
       (4, 'Farhan', 'farhan@example.com', 'Delhi'),
       (5, 'Kavya', 'kavya@example.com', 'Chennai');

INSERT INTO Orders (OrderID, CustomerID, OrderDate, Amount)
VALUES (101, 1, '2026-12-01', 15000),
       (102, 2, '2026-12-02', 8500),
       (103, 1, '2026-12-03', 22000),
       (104, 3, '2026-12-04', 4500),
       (105, 4, '2026-12-05', 12000),
       (106, 2, '2026-12-06', 7500);

-- 7. Display all customers and orders
SELECT * FROM Customers;
SELECT * FROM Orders;

-- 8. Update CustomerID 2's city to Hyderabad
UPDATE Customers
SET City = 'Hyderabad'
WHERE CustomerID = 2;

SELECT * FROM Customers WHERE CustomerID = 2;
