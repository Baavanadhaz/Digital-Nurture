/*
--------------------------------------------
Exercise 2 - Scenario 3
Add New Customer
--------------------------------------------
*/

CREATE OR REPLACE PROCEDURE AddNewCustomer(
    p_id NUMBER,
    p_name VARCHAR2,
    p_dob DATE,
    p_balance NUMBER
)
IS
BEGIN
    INSERT INTO Customers
    (CustomerID, Name, DOB, Balance, LastModified, IsVIP)
    VALUES
    (p_id, p_name, p_dob, p_balance, SYSDATE, 'N');

    COMMIT;

    DBMS_OUTPUT.PUT_LINE('Customer added successfully.');

EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        DBMS_OUTPUT.PUT_LINE('Customer ID already exists.');
END;
/