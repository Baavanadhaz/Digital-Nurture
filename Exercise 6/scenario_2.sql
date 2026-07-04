SET SERVEROUTPUT ON;

DECLARE
    CURSOR c2 IS
        SELECT AccountID, Balance
        FROM Accounts;

BEGIN
    FOR rec IN c2 LOOP
        UPDATE Accounts
        SET Balance = Balance - 100  -- annual fee
        WHERE AccountID = rec.AccountID;

        DBMS_OUTPUT.PUT_LINE('Fee applied to Account ID: ' || rec.AccountID);
    END LOOP;

    COMMIT;
END;
/