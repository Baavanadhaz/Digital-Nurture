SET SERVEROUTPUT ON;

DECLARE
    CURSOR c3 IS
        SELECT LoanID, InterestRate
        FROM Loans;

BEGIN
    FOR rec IN c3 LOOP
        UPDATE Loans
        SET InterestRate = InterestRate + 0.5
        WHERE LoanID = rec.LoanID;

        DBMS_OUTPUT.PUT_LINE('Updated Loan ID: ' || rec.LoanID);
    END LOOP;

    COMMIT;
END;
/