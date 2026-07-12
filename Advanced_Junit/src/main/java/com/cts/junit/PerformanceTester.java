package com.cts.junit;

public class PerformanceTester {

    public void performTask() {

        try {
            Thread.sleep(1000);
        }
        catch (InterruptedException e) {
            e.printStackTrace();
        }
    }
}