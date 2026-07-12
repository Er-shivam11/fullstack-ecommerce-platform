-- Active: 1772001090502@@127.0.0.1@3306@sql_practise

-- ok so i will proceed with 

-- CHAPTER 1 – HARD SQL BASICS (Senior / MAANG Level)

-- Q1. From the employees table, fetch emp_id, emp_name, salary such that:
--     - Salary is strictly greater than 70000
--     - Employee is NOT from HR department (dept_id = 2)
--     - Result should be sorted by salary descending
--     - Return only top 3 rows

-- Q2. From the customers table, find all customers who:
--     - Signed up in March 2023
--     - Belong to either Mumbai or Bangalore
--     - Output should contain customer_id, customer_name, city
--     - Results should be ordered by signup_date ascending

-- Q3. From the products table, fetch product_name and price such that:
--     - Product price is between 2000 and 50000 (inclusive)
--     - Category is NOT 'Furniture'
--     - Sort results by price first ascending, then product_name ascending

-- Q4. From the orders table, fetch order_id, customer_id, order_date such that:
--     - Orders were placed in March 2023
--     - Order date is NOT 1st March 2023
--     - Return the latest 3 orders only

-- Q5. From the employees table, fetch emp_name and joining_date such that:
--     - Employee joined before 2021
--     - Employee has a manager (manager_id is not NULL)
--     - Output should be sorted by joining_date descending


SELECT * from customers;
SELECT * from departments;
SELECT * from orders;
SELECT * from employees;
SELECT * from products;
SELECT * from user_logins;

select emp_id, emp_name,salary from employees where salary>70000 and dept_id!=2 order by salary desc limit 3;
select customer_id,customer_name,city from customers where city in ('Mumbai','Bangalore') order by signup_date asc;

select product_name,price from products where price between 2000 and 50000 and category!='Furniture' order by price asc, product_name asc;

select order_id,customer_id,order_date from orders where order_date between '2023-03-01' and '2023-03-31' and order_date!='2023-03-01' order by order_date desc limit 3;

select emp_name from employees where joining_date<'2021-01-01' and manager_id is not null order by joining_date desc;


-- CHAPTER 2 – AGGREGATION (Senior / MAANG Level)

-- Q1. From the orders table, find customer_id and total_order_count such that:
--     - Count total orders per customer
--     - Only include customers who have placed more than 1 order
--     - Sort by total_order_count descending, then customer_id ascending

-- Q2. From the orders table joined with products, find category and total_revenue such that:
--     - total_revenue = SUM(quantity * price)
--     - Consider only orders placed in March 2023
--     - Sort by total_revenue descending

-- Q3. From the employees table, find dept_id and avg_salary such that:
--     - Average salary is calculated per department
--     - Only include departments where average salary is greater than 75000
--     - Sort results by avg_salary descending

-- Q4. From the orders table, find order_date and daily_order_count such that:
--     - Count number of orders per day
--     - Consider only March 2023
--     - Return only days where more than 1 order was placed
--     - Sort by order_date ascending

-- Q5. From the products table joined with orders, find product_id and total_quantity_sold such that:
--     - total_quantity_sold = SUM(quantity)
--     - Include only products that have been sold at least once
--     - Sort by total_quantity_sold descending, then product_id ascending

select count(order_id) as total_order_count,customer_id from orders group by customer_id having count(order_id)>1 order by total_order_count desc,customer_id asc;

select p.category,sum(o.quantity*p.price) as total_revenue from orders o join products p on o.product_id=p.product_id where o.order_date between '2023-03-01' and '2023-03-31' group by p.category order by total_revenue desc;

select e.dept_id,avg(e.salary) as avg_salary from employees e group by dept_id having avg_salary>75000 order by avg_salary desc;

select order_date,count(order_id) as daily_order_count from orders group by order_date having order_date between '2023-03-01' and '2023-03-31' and count(order_id)>1 order by order_date asc;

select p.product_id,sum(o.quantity) as total_quantity_sold from products p left join orders o on p.product_id=o.product_id group by p.product_id having sum(o.quantity)>0 order by total_quantity_sold desc, p.product_id asc;


| Keyword      | When to Use                                      | One-Line Meaning       |
| ------------ | ------------------------------------------------ | ---------------------- |
| **WHERE**    | Before any counting / sum / avg                  | Filters **rows** first |
| **GROUP BY** | When you need totals / avg / count per something | Makes **groups**       |
| **HAVING**   | After sum / count / avg                          | Filters **groups**     |
| Situation                      | Use This            | Why                               |
| ------------------------------ | ------------------- | --------------------------------- |
| Filter raw rows                | `WHERE`             | Before grouping/joining           |
| Remove NULL rows manually      | `WHERE IS NOT NULL` | No join involved                  |
| Need totals / counts           | `GROUP BY`          | Define business level             |
| Filter on totals               | `HAVING`            | After aggregation                 |
| Need only matching records     | `INNER JOIN`        | Auto removes NULLs                |
| Need all records from one side | `LEFT JOIN`         | Preserve missing data             |
| LEFT JOIN + filter right table | `HAVING / WHERE`    | Be careful (may convert to INNER) |
| Aggregation after LEFT JOIN    | `COALESCE()`        | Avoid NULL totals                 |
| No aggregation present         | ❌ `GROUP BY`        | Unnecessary                       |
| Sorting results                | `ORDER BY`          | Final output stage                |



CHAPTER 3 – JOINS (SENIOR / MAANG LEVEL)

Q1. From orders and customers tables, fetch:
    - order_id
    - customer_name
    - city
    Include only those orders where the customer exists.

Q2. From customers and orders tables, fetch:
    - customer_id
    - customer_name
    - total_orders
    Include only customers who have placed at least one order.

Q3. From products and orders tables, fetch:
    - product_id
    - product_name
    - total_quantity_sold
    Include products even if they were never ordered.

Q4. From employees and departments tables, fetch:
    - emp_name
    - department_name
    Include employees even if they are not assigned to any department.

Q5. From employees table (self join), fetch:
    - employee_name
    - manager_name
    Include only employees who have a manager.


select o.order_id,c.customer_name,c.city from orders o left join customers c on c.customer_id=o.customer_id;
select count(o.order_id) as total_orders,c.customer_name,c.customer_id from orders o left join customers c on c.customer_id=o.customer_id group by c.customer_id having total_orders>0;

select p.product_id,p.product_name,sum(o.quantity) as total_quantity_sold from products p left join orders o on p.product_id=o.product_id group by p.product_id;

select e.emp_name,d.dept_name from employees e left join departments d on e.dept_id=d.dept_id group by e.emp_id;

select e.emp_name,m.emp_name as manager_name from employees e left join employees m on e.manager_id=m.emp_id;

SELECT e.emp_name AS employee_name,
       m.emp_name AS manager_name
FROM employees e
INNER JOIN employees m
ON e.manager_id = m.emp_id
ORDER BY manager_name, employee_name;

CHAPTER 4 – SUBQUERIES (IN, EXISTS, CORRELATED) – MAANG LEVEL

Q1. Fetch all employees whose salary is greater than the average salary of all employees.

Q2. Fetch customers who have never placed any order.

Q3. Fetch products whose price is higher than the average price of products in the same category.

Q4. Fetch employees who earn more than the average salary of their department.

Q5. Fetch orders that belong to customers from Mumbai.

select avg(salary) as avr_sal from employees ;