package com.example.testdome.service.impl;
import com.example.testdome.service.EtcService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;


@Service
public class KafkaService {

    @Autowired
    private EtcService etcService;

    @KafkaListener(topics = "etc_table4", groupId = "test_group")
    public void listen(String message) {
        System.out.println("Received message: " + message);
        etcService.SaveEtcFromJson(message);
    }
}