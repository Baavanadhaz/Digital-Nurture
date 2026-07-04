SET SERVEROUTPUT ON;

DECLARE
    CURSOR c1 IS
        SELECT c.CustomerID, c.Name, t.TransactionID, t.Amount, t.TransactionType
        FROM Customers c
        JOIN Accounts a ON c.CustomerID = a.CustomerID
        JOIN Transactions t ON a.AccountID = t.AccountID
        WHERE TO_CHAR(t.TransactionDate, 'MM-YYYY') = TO_CHAR(SYSDATE, 'MM-YYYY');

BEGIN
    FOR rec IN c1 LOOP
        DBMS_OUTPUT.PUT_LINE(
            'Customer: ' || rec.Name ||
            ' | Transaction ID: ' || rec.TransactionID ||
            ' | Type: ' || rec.TransactionType ||
            ' | Amount: ' || rec.Amount
        );
    END LOOP;
END;
/