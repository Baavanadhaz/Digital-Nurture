package com.cts.mockito;


import static org.mockito.Mockito.*;
import static org.junit.jupiter.api.Assertions.*;

import org.junit.jupiter.api.Test;



public class NetworkServiceTest {


    @Test
    public void testServiceWithMockNetworkClient(){


        NetworkClient mockClient =
                mock(NetworkClient.class);



        when(mockClient.connect())
                .thenReturn("Mock Connection");



        NetworkService service =
                new NetworkService(mockClient);



        String result =
                service.connectToServer();



        assertEquals(
                "Connected to Mock Connection",
                result
        );


    }

}