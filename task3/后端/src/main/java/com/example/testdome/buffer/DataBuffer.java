package com.example.testdome.buffer;

import com.example.testdome.pojo.Etc;
import org.springframework.stereotype.Component;

import javax.annotation.Resource;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

@Component
public class DataBuffer {
    private final List<Etc> buffer = new CopyOnWriteArrayList<>();




}
