package com.cts.junit;

import static org.junit.jupiter.api.Assertions.assertThrows;
import org.junit.jupiter.api.Test;

public class ExceptionThrowerTest {

    @Test
    void testExceptionThrowing() {

        ExceptionThrower obj = new ExceptionThrower();

        assertThrows(
            IllegalArgumentException.class,
            () -> obj.throwException()
        );
    }
}