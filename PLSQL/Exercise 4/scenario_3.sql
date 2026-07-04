CREATE OR REPLACE FUNCTION HasSufficientBalance(
    p_accountID NUMBER,
    p_amount NUMBER
)
RETURN NUMBER
IS
    v_balance NUMBER;
BEGIN
    SELECT Balance
    INTO v_balance
    FROM Accounts
    WHERE AccountID = p_accountID;

    IF v_balance >= p_amount THEN
        RETURN 1;  -- sufficient
    ELSE
        RETURN 0;  -- insufficient
    END IF;
END;
/