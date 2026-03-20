package com.example.testdome.service.impl;


import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.core.metadata.IPage;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.example.testdome.buffer.DataBuffer;
import com.example.testdome.mapper.EtcMapper;
import com.example.testdome.pojo.Etc;
import com.example.testdome.service.EtcService;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import javax.annotation.Resource;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@Slf4j
public class EtcServiceImpl extends ServiceImpl<EtcMapper, Etc> implements EtcService {
    @Resource
    private DataBuffer dataBuffer;

    @Autowired
    EtcMapper etcMapper;


    // 分页偏移量
    private int offset = 0;
    private static final int LIMIT = 100; // 每次读取 100 行

    /**
     * 每隔 5 秒钟读取 100 行数据
     */
    @Scheduled(fixedRate = 5000)
    public void readData() {
        // 使用 MyBatis-Plus 的 QueryWrapper 查询
        QueryWrapper<Etc> queryWrapper = new QueryWrapper<>();
        queryWrapper.orderByAsc("XH"); // 按主键升序读取
        queryWrapper.last("LIMIT " + LIMIT + " OFFSET " + offset);

        // 查询数据
        List<Etc> etcList = etcMapper.selectList(queryWrapper);

        // 如果数据为空，重置偏移量
        if (etcList.isEmpty()) {
            System.out.println("所有数据已读取完毕，重置偏移量。");
            offset = 0;
        } else {
            // 打印读取到的数据
            etcList.forEach(System.out::println);
            // 更新偏移量
            offset += LIMIT;
        }
    }


    @Override
    public List<Map<String,Object>> queryCountGroupbyCX(){
        QueryWrapper<Etc> queryWrapper = new QueryWrapper<>();
        queryWrapper.select("LEFT(CX, 3) AS CX", "COUNT(*) AS count")
                .groupBy("LEFT(CX, 3)");
        List<Map<String, Object>> result =
                etcMapper.selectMaps(queryWrapper);
        return result;

    }

    @Override
    public List<Map<String,Object>> queryCountGroupbyZK(){
        QueryWrapper<Etc> queryWrapper = new QueryWrapper<>();
        queryWrapper.select("SUBSTRING(CX, 5, 1) AS ZK", "COUNT(*) AS count")
                .groupBy("SUBSTRING(CX, 5, 1)");
        List<Map<String, Object>> result =
                etcMapper.selectMaps(queryWrapper);
        return result;
    }

    @Override
    public List<Map<String,Object>> queryCountGroupbyRZK(){
        QueryWrapper<Etc> queryWrapper = new QueryWrapper<>();
        queryWrapper.select("SFZCKMC", "COUNT(*) AS count")
                .groupBy("SFZCKMC");
                //.in("SFZCKMC","丰县","高速五大队","沛县","邳州市","睢宁县","铜山县","新沂市");
        List<Map<String, Object>> result =
                etcMapper.selectMaps(queryWrapper);
        return result;
    }

    @Override
    public List<Map<String,Object>> queryCountGroupbySF(){
        QueryWrapper<Etc> queryWrapper = new QueryWrapper<>();
        queryWrapper.select("LEFT(CP, 1)", "COUNT(*) AS count")
                .groupBy("LEFT(CP, 1)")
                .notIn("LEFT(CP, 1)","空");
        List<Map<String, Object>> result =
                etcMapper.selectMaps(queryWrapper);
        return result;
    }

    @Override
    public List<Map<String,Object>> queryCountGroupbyBZ(){
        QueryWrapper<Etc> queryWrapper = new QueryWrapper<>();
        queryWrapper.select("BZ", "COUNT(*) AS count")
                .groupBy("BZ");
        List<Map<String, Object>> result =
                etcMapper.selectMaps(queryWrapper);
        return result;
    }

    @Override
    public List<Map<String,Object>> queryCountGroupbySJ(){
        QueryWrapper<Etc> queryWrapper = new QueryWrapper<>();
        queryWrapper.select("SUBSTRING(CKSJ, 12, 2) AS SJ", "COUNT(*) AS count")
                .eq("BZ","入")
                //.notIn("CKSJ","空")
                .groupBy("SUBSTRING(CKSJ, 12, 2)");
        List<Map<String, Object>> result = etcMapper.selectMaps(queryWrapper);
        return result;
    }

    @Override
    public Map<String,Object> queryByMutiCondition
            (String queryCP,String queryCX,String querySFZCKMC,String queryRKSJ,
             String queryBZ,Integer pageNum,Integer pageSize){

        Page<Etc> page = new Page<>(pageNum, pageSize, true);

        QueryWrapper<Etc> queryWrapper = new QueryWrapper<>();
        if(!queryCP.isEmpty()) queryWrapper.like("CP", queryCP);
        if(!queryCX.isEmpty()) queryWrapper.like("CX", queryCX);
        if(!querySFZCKMC.isEmpty()) queryWrapper.like("SFZCKMC", querySFZCKMC);
        if(!queryRKSJ.isEmpty()) queryWrapper.like("RKSJ", queryRKSJ);
        if(!queryBZ.isEmpty()) queryWrapper.like("BZ", queryBZ);

        long queryNum = count(queryWrapper);

        IPage<Etc> etcPage = etcMapper.selectPage(page, queryWrapper);
        List<Etc> etcs = etcPage.getRecords();
        Map<String,Object> result = new HashMap<>() ;
        result.put("etcs",etcs);
        result.put("queryNum",queryNum);
        log.info("Received queryBZ: {}"+"!", queryBZ);


        return result;
    }



    public long getCountByBZ(String bzz) {
        QueryWrapper<Etc> queryWrapper = new QueryWrapper<>();
        queryWrapper.eq("BZ",bzz);
        log.info("做了");
        //return etcMapper.selectCount(queryWrapper);
        long tmp = 0;
        if(bzz == "入")  tmp = 999;
        else tmp = 189;
        return tmp;
    }
    
    
    @Override
    public String queryTotalNum(){
        log.info("进了没进了没");
        QueryWrapper<Etc> queryWrapper = new QueryWrapper<>();
        long carNum = etcMapper.selectCount(null);
        long carInNum = getCountByBZ("入");
        long carOutNum = getCountByBZ("出");
        //queryWrapper.ne("CP", "N");
        log.info("{}",carInNum);
        long carVaildNum = etcMapper.selectCount(queryWrapper);
        double carVaildRadio = Math.round((double)carVaildNum/carNum*1000.0) / 10.0;


        // 将数据条数封装成 JSON 格式返回
        return "{\"carNum\": " + carNum + ",\"carInNum\": "+ carInNum
                + ",\"carOutNum\": "+ carOutNum + ",\"carVaildNum\": "+ carVaildNum
                + ",\"carVaildRadio\": "+ carVaildRadio + "}";
    }

    @Override
    public void SaveEtcFromJson(String json){
            try {
                // 将JSON字符串转换为实体类
                ObjectMapper objectMapper = new ObjectMapper();
                Etc etc = objectMapper.readValue(json, Etc.class);
                save(etc);
            } catch (Exception e) {
                e.printStackTrace();
                // 处理异常情况，比如日志记录或抛出自定义异常
            }

    }


}
