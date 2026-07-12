package com.cts.mockito;


import static org.mockito.Mockito.*;
import static org.junit.jupiter.api.Assertions.*;

import org.junit.jupiter.api.Test;



public class MultiReturnServiceTest {


    @Test
    public void testMultipleReturns(){


        Repository mockRepository =
                mock(Repository.class);



        when(mockRepository.getData())

                .thenReturn("First Mock Data")

                .thenReturn("Second Mock Data");



        Service service =
                new Service(mockRepository);



        String first =
                service.processData();



        String second =
                service.processData();



        assertEquals(
                "Processed First Mock Data",
                first
        );


        assertEquals(
                "Processed Second Mock Data",
                second
        );

    }

}
