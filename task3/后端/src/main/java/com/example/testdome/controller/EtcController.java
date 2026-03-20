package com.example.testdome.controller;

import com.example.testdome.service.EtcService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin(origins = "*", maxAge = 3600) // 允许访问的域，设置缓存时间
public class EtcController {

    @Autowired
    EtcService etcService;

    @GetMapping("/queryCountGroupbyCX")
    public List<Map<String,Object>> queryCountGroupbyCX(){
        return etcService.queryCountGroupbyCX();
    }

    @GetMapping("/queryCountGroupbyZK")
    public List<Map<String,Object>> queryCountGroupbyZK(){
        return etcService.queryCountGroupbyZK();
    }

    @GetMapping("/queryCountGroupbyRZK")
    public List<Map<String,Object>> queryCountGroupbyRZK(){
        return etcService.queryCountGroupbyRZK();
    }

    @GetMapping("/queryCountGroupbySF")
    public List<Map<String,Object>> queryCountGroupbySF(){
        return etcService.queryCountGroupbySF();
    }

    @GetMapping("/queryCountGroupbyBZ")
    public List<Map<String,Object>> queryCountGroupbyBZ() { return etcService.queryCountGroupbyBZ(); }

    @GetMapping("/queryCountGroupbySJ")
    public List<Map<String,Object>> queryCountGroupbySJ() { return etcService.queryCountGroupbySJ(); }

    @GetMapping("/queryTotalNum")
    public String queryTotalNum(){return etcService.queryTotalNum();}

    @GetMapping("/queryByMutiCondition")
    public Map<String,Object> queryByMutiCondition
            (@RequestParam("CP") String queryCP,
             @RequestParam("CX") String queryCX,
             @RequestParam("SFZCKMC") String querySFZCKMC,
             @RequestParam("RKSJ") String queryRKSJ,
             @RequestParam("BZ") String queryBZ,
             @RequestParam Integer pageNum,
             @RequestParam Integer pageSize)
    {
        return etcService.queryByMutiCondition(queryCP,queryCX,querySFZCKMC,queryRKSJ,queryBZ
        ,pageNum,pageSize);
    }



//    @Autowired
//    private KafkaService kafkaService;
//
//    @GetMapping("/send/{message}")
//    public String sendMessage(@PathVariable String message){
//        kafkaService.sendMessage(message);
//        return "Message sent successfully";
//    }
}
