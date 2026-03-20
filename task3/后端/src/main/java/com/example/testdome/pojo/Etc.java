package com.example.testdome.pojo;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableField;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

@Data
@TableName("etc_table") // 指定数据库中的表名
public class Etc {
    @TableId(type = IdType.AUTO,value = "XH")
    private Integer XH;
    @TableField("CP")
    private String CP;
    @TableField("CX")
    private String CX;
    @TableField("RKSJ")
    private String RKSJ;
    @TableField("SFZRKMC")
    private String SFZRKMC;
    @TableField("CKSJ")
    private String CKSJ;
    @TableField("SFZCKMC")
    private String SFZCKMC;
    @TableField("BZ")
    private String BZ;
}