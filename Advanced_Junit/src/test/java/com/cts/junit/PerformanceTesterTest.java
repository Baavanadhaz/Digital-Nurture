package com.cts.junit;

import static org.junit.jupiter.api.Assertions.assertTimeout;
import java.time.Duration;
import org.junit.jupiter.api.Test;

public class PerformanceTesterTest {


    @Test
    void testPerformance() {

        PerformanceTester obj = new PerformanceTester();

        assertTimeout(
            Duration.ofSeconds(2),
            () -> obj.performTask()
        );
    }
}
