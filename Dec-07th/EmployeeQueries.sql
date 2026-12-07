-- Sample table and data
CREATE TABLE Employees (
    EmployeeId INT PRIMARY KEY,
    Name       VARCHAR(100) NOT NULL,
    Department VARCHAR(50) NOT NULL,
    Salary     DECIMAL(10, 2) NOT NULL,
    City       VARCHAR(50) NOT NULL
);

INSERT INTO Employees (EmployeeId, Name, Department, Salary, City)
VALUES (1, 'Asha Rao', 'Finance', 48000, 'Pune'),
       (2, 'Rahul Sen', 'IT', 65000, 'Bangalore'),
       (3, 'Meera Nair', 'HR', 42000, 'Kochi'),
       (4, 'Karan Shah', 'Finance', 72000, 'Mumbai'),
       (5, 'Divya Menon', 'IT', 50000, 'Bangalore'),
       (6, 'Arjun Das', 'IT', 58000, 'Hyderabad');

-- 1. Retrieve all employees from the Finance department
SELECT *
FROM Employees
WHERE Department = 'Finance';

-- 2. Retrieve employees earning more than 50,000
SELECT *
FROM Employees
WHERE Salary > 50000;

-- 3. Retrieve IT employees working in Bangalore
SELECT *
FROM Employees
WHERE Department = 'IT'
  AND City = 'Bangalore';
