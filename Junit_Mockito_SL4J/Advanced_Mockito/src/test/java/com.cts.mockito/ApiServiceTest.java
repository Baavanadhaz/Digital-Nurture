
package com.cts.mockito;


import static org.mockito.Mockito.*;
import static org.junit.jupiter.api.Assertions.*;

import org.junit.jupiter.api.Test;



public class ApiServiceTest {


    @Test
    public void testServiceWithMockRestClient(){


        RestClient mockRestClient = mock(RestClient.class);



        when(mockRestClient.getResponse())
                .thenReturn("Mock Response");



        ApiService service =
                new ApiService(mockRestClient);



        String result = service.fetchData();



        assertEquals(
                "Fetched Mock Response",
                result
        );

    }
}