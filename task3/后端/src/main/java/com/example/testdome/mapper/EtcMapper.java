package com.example.testdome.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.example.testdome.pojo.Etc;
import org.apache.ibatis.annotations.Insert;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface EtcMapper extends BaseMapper<Etc> {

}
