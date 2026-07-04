CREATE OR REPLACE PACKAGE EmployeeManagement AS

    PROCEDURE HireEmployee(
        p_id NUMBER,
        p_name VARCHAR2,
        p_position VARCHAR2,
        p_salary NUMBER,
        p_dept VARCHAR2
    );

    PROCEDURE UpdateEmployee(
        p_id NUMBER,
        p_salary NUMBER
    );

    FUNCTION CalculateAnnualSalary(
        p_salary NUMBER
    ) RETURN NUMBER;

END EmployeeManagement;
/
CREATE OR REPLACE PACKAGE BODY EmployeeManagement AS

    PROCEDURE HireEmployee(
        p_id NUMBER,
        p_name VARCHAR2,
        p_position VARCHAR2,
        p_salary NUMBER,
        p_dept VARCHAR2
    )
    IS
    BEGIN
        INSERT INTO Employees
        VALUES (p_id, p_name, p_position, p_salary, p_dept, SYSDATE);

        COMMIT;
        DBMS_OUTPUT.PUT_LINE('Employee hired');
    END;

    PROCEDURE UpdateEmployee(
        p_id NUMBER,
        p_salary NUMBER
    )
    IS
    BEGIN
        UPDATE Employees
        SET Salary = p_salary
        WHERE EmployeeID = p_id;

        COMMIT;
        DBMS_OUTPUT.PUT_LINE('Employee updated');
    END;

    FUNCTION CalculateAnnualSalary(
        p_salary NUMBER
    ) RETURN NUMBER
    IS
    BEGIN
        RETURN p_salary * 12;
    END;

END EmployeeManagement;
/