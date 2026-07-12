package com.cts.junit;

public class ExceptionThrower {

    public void throwException() {
        throw new IllegalArgumentException("This is an expected exception");
    }
}