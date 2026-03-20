package com.example.testdome.service;
import java.util.List;
import java.util.Map;

public interface EtcService {

    List<Map<String,Object>> queryCountGroupbyCX();
    List<Map<String,Object>> queryCountGroupbyZK();
    List<Map<String,Object>> queryCountGroupbyRZK();
    List<Map<String,Object>> queryCountGroupbySF();
    List<Map<String,Object>> queryCountGroupbyBZ();
    List<Map<String,Object>> queryCountGroupbySJ();
    Map<String,Object> queryByMutiCondition
            (String queryCP,String queryCX,String querySFZCKMC,String queryRKSJ,
             String queryBZ,Integer pageNum,Integer pageSize);
    String queryTotalNum();
    void SaveEtcFromJson(String json);
}
