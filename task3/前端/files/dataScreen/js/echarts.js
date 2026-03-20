
$(function () {
    fetchAllData()
    setInterval(fetchAllData, 3000);
    function fetchAllData() {
        const request1 = fetch('http://localhost:8086/queryCountGroupbyZK');
        const request2 = fetch('http://localhost:8086/queryCountGroupbyCX');
        const request3 = fetch('http://localhost:8086/queryCountGroupbyRZK');
        const request4 = fetch('http://localhost:8086/queryCountGroupbySF');
        const request5 = fetch('http://localhost:8086/queryCountGroupbyBZ');
        const request6 = fetch('http://localhost:8086/queryCountGroupbySJ');
        Promise.all([request1, request2, request3, request4, request5, request6])
            .then(responses => {
                // 对每个响应进行解析
                const promises = responses.map(response => response.json());
                return Promise.all(promises); // 解析所有响应的 JSON 数据
            })
            .then(dataArray => {
                // dataArray 包含了两个请求返回的 JSON 数据
                const [data1, data2, data3, data4, data5, data6] = dataArray;
                // 在这里对获取到的数据进行操作

                // // 调用处理数据的函数
                echarts_1(data4);
                echarts_2(data2);
                // echarts_6(data1);
                const provinces = {
                    "京": "北京",
                    "津": "天津",
                    "冀": "河北",
                    "晋": "山西",
                    "蒙": "内蒙古",
                    "辽": "辽宁",
                    "吉": "吉林",
                    "黑": "黑龙江",
                    "沪": "上海",
                    "苏": "江苏",
                    "浙": "浙江",
                    "皖": "安徽",
                    "闽": "福建",
                    "赣": "江西",
                    "鲁": "山东",
                    "豫": "河南",
                    "鄂": "湖北",
                    "湘": "湖南",
                    "粤": "广东",
                    "桂": "广西",
                    "琼": "海南",
                    "渝": "重庆",
                    "川": "四川",
                    "贵": "贵州",
                    "云": "云南",
                    "陕": "陕西",
                    "甘": "甘肃",
                    "青": "青海",
                    "宁": "宁夏",
                    "新": "新疆",
                    "港": '香港',
                    "澳": "澳门",
                    "藏": '西藏'
                };
                if (data4.length) {
                    data4.forEach(item => {
                        item.name = provinces[item['LEFT(CP, 1)']]
                    })
                }
                map(data4);
                echarts_3(data6);
                echarts_4(data3);
                echarts_5(data5);
                echarts_6();
            })
            .catch(error => {
                console.error('Error fetching data:', error);
            });

    }

    function echarts_1(data4) {
        // 车站分布
        var myChart = echarts.init(document.getElementById('echarts_1'));
        // console.log(data4)
        // const data = data4.map(item => {
        //     return {
        //         name: item.provinces,
        //         value: item.count
        //     };
        // }).sort((a, b) => b.value - a.value);
        // const top5Data = data.slice(0, 5);
        // if (data.length > 5) {
        // const othersCount = data.slice(5).reduce((sum, item) => sum + item.value, 0);
        // top5Data.push({ name: '其他', value: othersCount });
        // }
        // console.log(top5Data);

        // backgroundColor: 设置饼图的背景颜色为透明。
        // tooltip: 配置鼠标悬停在饼图扇形上时的提示框显示内容，包括显示数据名称、数值和占比。
        // color: 设置饼图扇形的颜色数组。
        // legend: 图例组件，设置了图例的位置、数据、样式等信息。
        // series: 系列列表，其中包含两个饼图系列。第一个系列定义了实际的饼图数据展示，包括名称、类型、样式等.
        // option = {
        //     backgroundColor: 'rgba(0,0,0,0)',
        //     tooltip: {
        //         trigger: 'item',
        //         formatter: "{b}: <br/>{c} ({d}%)"
        //     },
        //     color: ['#af89d6', '#4ac7f5', '#0089ff', '#f36f8a', '#f5c847'],
        //     legend: { //图例组件，颜色和名字
        //         x: '70%',
        //         y: 'center',
        //         orient: 'vertical',
        //         itemGap: 12, //图例每项之间的间隔
        //         itemWidth: 20,
        //         itemHeight: 20,
        //         icon: 'rect',
        //         //data: ['客', '货'],
        //         textStyle: {
        //             color: [],
        //             fontStyle: 'normal',
        //             fontFamily: '微软雅黑',
        //             fontSize: 18,
        //         }
        //     },
        //     series: [{
        //         name: '省份占比',
        //         type: 'pie',
        //         clockwise: false, //饼图的扇区是否是顺时针排布
        //         minAngle: 20, //最小的扇区角度（0 ~ 360）
        //         center: ['35%', '50%'], //饼图的中心（圆心）坐标
        //         radius: [50, 75], //饼图的半径
        //         avoidLabelOverlap: true, ////是否启用防止标签重叠
        //         itemStyle: { //图形样式
        //             normal: {
        //                 borderColor: '#1e2239',
        //                 borderWidth: 2,
        //             },
        //         },
        //         label: { //标签的位置
        //             normal: {
        //                 show: true,
        //                 position: 'inside', //标签的位置
        //                 formatter: "{d}%",
        //                 textStyle: {
        //                     color: '#fff',
        //                 }
        //             },
        //             emphasis: {
        //                 show: true,
        //                 textStyle: {
        //                     fontWeight: 'bold'
        //                 }
        //             }
        //         },
        //         data: data
        //     }, {
        //         name: '',
        //         type: 'pie',
        //         clockwise: false,
        //         silent: true,
        //         minAngle: 20, //最小的扇区角度（0 ~ 360）
        //         center: ['35%', '50%'], //饼图的中心（圆心）坐标
        //         radius: [0, 40], //饼图的半径
        //         itemStyle: { //图形样式
        //             normal: {
        //                 borderColor: '#1e2239',
        //                 borderWidth: 1.5,
        //                 opacity: 0.21,
        //             }
        //         },
        //         label: { //标签的位置
        //             normal: {
        //                 show: false,
        //             }
        //         },
        //         data: data
        //     }]
        // };
        const data = [
        { name: '江苏', value: 84.40 },
        { name: '山东', value: 6.12 },
        { name: '河北', value: 1.83 },
        { name: '河南', value: 1.23 },
        { name: '其他', value: 6.42 }
    ];

    // 配置选项
    const option = {
        title: {
            left: 'center',
            top: 20,
            textStyle: {
                color: '#333',
                fontSize: 18
            }
        },
        tooltip: {
            trigger: 'item',
            formatter: '{a} <br/>{b}: {c}% ({d}%)'
        },
        legend: {
            orient: 'horizontal',
            bottom: 0,
            textStyle: { // 设置图例字体颜色
            color: '#ffffff'
            },
            data: data.map(item => item.name) // 自动生成图例
        },
        series: [
            {
                name: '省份占比',
                type: 'pie',
                radius: '50%',
                center: ['50%', '46%'],
                data: data, // 数据源
                label: {
                    formatter: '{b}: {d}%', // 显示名称和百分比
                    textStyle: { // 设置图例字体颜色
                    color: '#ffffff'
                    },
                    position: 'outside'
                },
                emphasis: {
                    itemStyle: {
                        shadowBlur: 10,
                        shadowOffsetX: 0,
                        shadowColor: 'rgba(0, 0, 0, 0.5)'
                    }
                }
            }
        ]
    };


        // 使用刚指定的配置项和数据显示图表。
        myChart.setOption(option);
        window.addEventListener("resize", function () {
            myChart.resize();
        });
    }
    function echarts_2(data2) {

        // 车型分布
        // var myChart = echarts.init(document.getElementById('echarts_2'));
        //
        // const data = data2.map(item => {
        //     return {
        //         name: item.CX,
        //         value: item.count
        //     };
        // });
        // console.log(data)
        var myChart = echarts.init(document.getElementById('echarts_2'));
        // 假设 data2 已经是你提供的原始数据
        const data = data2.map(item => ({
            name: item.CX,
            value: item.count
        }));

        // 按照数量降序排序并取前十名
        const top10Data = data.sort((a, b) => b.value - a.value).slice(0,10);

        console.log(top10Data);
        option = {
            backgroundColor: 'rgba(0,0,0,0)',
            tooltip: {
                trigger: 'item',
                formatter: "{b}  <br/>{c}辆"
            },
            legend: {
                x: 'center',
                y: '2%',
                data: ['一型车', '二型车', '三型车', '四型车', '五型车', '六型车'],
                icon: 'circle',
                textStyle: {
                    color: '#fff',
                }
            },
            calculable: true,
            series: [{
                name: '车型',
                type: 'pie',
                //起始角度，支持范围[0, 360]
                startAngle: 0,
                //饼图的半径，数组的第一项是内半径，第二项是外半径
                radius: [10, 50],
                //支持设置成百分比，设置成百分比时第一项是相对于容器宽度，第二项是相对于容器高度
                center: ['50%', '60%'],
                //是否展示成南丁格尔图，通过半径区分数据大小。可选择两种模式：
                // 'radius' 面积展现数据的百分比，半径展现数据的大小。
                //  'area' 所有扇区面积相同，仅通过半径展现数据大小
                roseType: 'radius',
                //是否启用防止标签重叠策略，默认开启，圆环图这个例子中需要强制所有标签放在中心位置，可以将该值设为 false。
                avoidLabelOverlap: true,
                label: {
                    normal: {
                        show: true,
                        formatter: '{b}:{c}辆'
                    },
                    emphasis: {
                        show: true
                    }
                },
                labelLine: {
                    normal: {
                        show: true,
                        length2: 1,
                    },
                    emphasis: {
                        show: true
                    }
                },
                data: top10Data
            }]
        };

        // 使用刚指定的配置项和数据显示图表。
        myChart.setOption(option);
        window.addEventListener("resize", function () {
            myChart.resize();
        });
    }
    function map(data4) {
        // 地图
        var myChart = echarts.init(document.getElementById('map'));
        var nameColor = " rgb(55, 75, 113)"
        var name_fontFamily = '宋体'
        var name_fontSize = 35
        var mapName = 'china'
        var data = []
        var geoCoordMap = {};
        var toolTipData = [];

        /*获取地图数据*/
        myChart.showLoading();
        var mapFeatures = echarts.getMap(mapName).geoJson.features;
        myChart.hideLoading();
        mapFeatures.forEach(function (v) {
            // 地区名称
            var name = v.properties.name;
            // 地区经纬度
            geoCoordMap[name] = v.properties.cp;
            console.log(name);
            data4.forEach(item => {
                if (item.name == name) {
                    data.push({
                        name: name,
                        value: item.count / 1000
                    })
                    toolTipData.push({
                        name: name,
                        value: [{
                            name: "总量",
                            value: item.count  + '辆'
                        }
                        ]
                    })
                }
            })
        });

        var max = 480,
            min = 9; // todo
        var maxSize4Pin = 50,
            minSize4Pin = 20;

        var convertData = function (data) {
            var res = [];
            for (var i = 0; i < data.length; i++) {
                var geoCoord = geoCoordMap[data[i].name];
                if (geoCoord) {
                    res.push({
                        name: data[i].name,
                        value: geoCoord.concat(data[i].value),
                    });
                }
            }
            return res;
        };

        option = {
            tooltip: {
                trigger: 'item',
                formatter: function (params) {
                    if (typeof (params.value)[2] == "undefined") {
                        var toolTiphtml = ''
                        for (var i = 0; i < toolTipData.length; i++) {
                            if (params.name == toolTipData[i].name) {
                                toolTiphtml += toolTipData[i].name + ':<br>'
                                for (var j = 0; j < toolTipData[i].value.length; j++) {
                                    toolTiphtml += toolTipData[i].value[j].name + ':' + toolTipData[i].value[j].value + "<br>"
                                }
                            }
                        }
                        return toolTiphtml;
                    } else {
                        var toolTiphtml = ''
                        for (var i = 0; i < toolTipData.length; i++) {
                            if (params.name == toolTipData[i].name) {
                                toolTiphtml += toolTipData[i].name + ':<br>'
                                for (var j = 0; j < toolTipData[i].value.length; j++) {
                                    toolTiphtml += toolTipData[i].value[j].name + ':' + toolTipData[i].value[j].value + "<br>"
                                }
                            }
                        }
                        return toolTiphtml;
                    }
                }
            },
            legend: {
                orient: 'vertical',
                y: 'bottom',
                x: 'right',
                data: ['credit_pm2.5'],
                textStyle: {
                    color: '#fff'
                }
            },
            visualMap: {
                show: false,
                min: 0,
                max: 600,
                left: 'left',
                top: 'bottom',
                text: ['高', '低'], // 文本，默认为数值文本
                calculable: true,
                seriesIndex: [1],
                inRange: {
                    color: ['#22e5e8', '#0035f9', '#22e5e8'] // 蓝绿
                }
            },
            /*工具按钮组*/
            toolbox: {
                show: false,
                orient: 'vertical',
                left: 'right',
                top: 'center',
                feature: {

                    dataView: {
                        readOnly: false
                    },
                    restore: {},
                    saveAsImage: {}
                }
            },
            geo: {
                show: true,
                map: mapName,
                label: {
                    normal: {
                        show: false
                    },
                    emphasis: {
                        show: false
                    }
                },
                roam: true,
                itemStyle: {
                    normal: {
                        areaColor: '#031525',
                        borderColor: '#097bba'
                    },
                    emphasis: {
                        areaColor: '#2B91B7'
                    }
                }
            },
            series: [{
                name: '散点',
                type: 'scatter',
                coordinateSystem: 'geo',
                data: convertData(data),
                symbolSize: function (val) {
                    return val[2] / 10;
                },
                label: {
                    normal: {
                        formatter: '{b}',
                        position: 'right',
                        show: false
                    },
                    emphasis: {
                        show: false
                    }
                },
                itemStyle: {
                    normal: {
                        color: 'rgba(255,255,0,0.8)'
                    }
                }
            },
            {
                type: 'map',
                map: mapName,
                geoIndex: 0,
                aspectScale: 0.75, //长宽比
                showLegendSymbol: false, // 存在legend时显示
                label: {
                    normal: {
                        show: true
                    },
                    emphasis: {
                        show: false,
                        textStyle: {
                            color: '#fff'
                        }
                    }
                },
                roam: true,
                itemStyle: {
                    normal: {
                        areaColor: '#031525',
                        borderColor: '#3B5077',
                    },
                    emphasis: {
                        areaColor: '#2B91B7'
                    }
                },
                animation: false,
                data: data
            },
            {
                name: '点',
                type: 'scatter',
                coordinateSystem: 'geo',
                symbol: 'pin', //气泡
                symbolSize: function (val) {
                    var a = (maxSize4Pin - minSize4Pin) / (max - min);
                    var b = minSize4Pin - a * min;
                    b = maxSize4Pin - a * max;
                    return a * val[2] + b;
                },
                label: {

                    normal: {
                        show: false,
                        formatter: function (params) { return params.data.value[2] },
                        textStyle: {
                            color: '#fff',
                            fontSize: 9,
                        }
                    }
                },
                itemStyle: {

                    normal: {
                        color: 'rgba(255,255,0,0)', //标志颜色
                    }
                },
                zlevel: 6,
                data: convertData(data),
            },
            {
                name: 'Top 5',
                type: 'effectScatter',
                coordinateSystem: 'geo',
                data: convertData(data.sort(function (a, b) {
                    return b.value - a.value;
                }).slice(0, 5)),
                symbolSize: function (val) {
                    return val[2] / 10;
                },
                showEffectOn: 'render',
                rippleEffect: {
                    brushType: 'stroke'
                },
                hoverAnimation: true,
                label: {
                    normal: {
                        formatter: '{b}',
                        position: 'right',
                        show: true
                    }
                },
                itemStyle: {
                    normal: {
                        color: 'rgba(255,255,0,0.8)',
                        shadowBlur: 10,
                        shadowColor: '#05C3F9'
                    }
                },
                zlevel: 1
            },

            ]
        };

        // 使用刚指定的配置项和数据显示图表。
        myChart.setOption(option);
        window.addEventListener("resize", function () {
            myChart.resize();
        });
    }
    // function echarts_3(data6) {
    //     // 每时数据
    //     const data = data6.map(item => {
    //         return {
    //             name: item.RKSJ,
    //             value: item.count
    //         };
    //     });
    //     var myChart = echarts.init(document.getElementById('echarts_3'));
    //
    //     option = {
    //
    //         tooltip: {
    //             trigger: 'axis'
    //         },
    //         legend: {
    //             orient: 'vertical',
    //             data: ['简易程序案件数']
    //         },
    //         grid: {
    //             left: '3%',
    //             right: '3%',
    //             top: '8%',
    //             bottom: '5%',
    //             containLabel: true
    //         },
    //         color: ['#a4d8cc', '#25f3e6'],
    //         toolbox: {
    //             show: false,
    //             feature: {
    //                 mark: { show: true },
    //                 dataView: { show: true, readOnly: false },
    //                 magicType: { show: true, type: ['line', 'bar', 'stack', 'tiled'] },
    //                 restore: { show: true },
    //                 saveAsImage: { show: true }
    //             }
    //         },
    //
    //         calculable: true,
    //         xAxis: [
    //             {
    //                 type: 'category',
    //
    //                 axisTick: { show: false },
    //
    //                 boundaryGap: false,
    //                 axisLabel: {
    //                     textStyle: {
    //                         color: '#ccc',
    //                         fontSize: '12'
    //                     },
    //                     lineStyle: {
    //                         color: '#2c3459',
    //                     },
    //                     interval: { default: 0 },
    //                     rotate: 50,
    //                     formatter: function (params) {
    //                         var newParamsName = "";// 最终拼接成的字符串
    //                         var paramsNameNumber = params.length;// 实际标签的个数
    //                         var provideNumber = 4;// 每行能显示的字的个数
    //                         var rowNumber = Math.ceil(paramsNameNumber / provideNumber);// 换行的话，需要显示几行，向上取整
    //                         /**
    //                          * 判断标签的个数是否大于规定的个数， 如果大于，则进行换行处理 如果不大于，即等于或小于，就返回原标签
    //                          */
    //                         // 条件等同于rowNumber>1
    //                         if (paramsNameNumber > provideNumber) {
    //                             /** 循环每一行,p表示行 */
    //                             var tempStr = "";
    //                             tempStr = params.substring(0, 4);
    //                             newParamsName = tempStr + "...";// 最终拼成的字符串
    //                         } else {
    //                             // 将旧标签的值赋给新标签
    //                             newParamsName = params;
    //                         }
    //                         //将最终的字符串返回
    //                         return newParamsName
    //                     }
    //
    //                 },
    //                 data: ['0时', '1时', '2时', '3时', '4时', '5时', '6时', '7时', '8时', '9时', '10时', '11时', '12时', '13时', '14时', '15时', '16时', '17时'
    //                     , '18时', '19时', '20时', '21时', '22时', '23时']
    //             }
    //         ],
    //         yAxis: {
    //
    //             type: 'value',
    //             axisLabel: {
    //                 textStyle: {
    //                     color: '#ccc',
    //                     fontSize: '12',
    //                 }
    //             },
    //             axisLine: {
    //                 lineStyle: {
    //                     color: 'rgba(160,160,160,0.3)',
    //                 }
    //             },
    //             splitLine: {
    //                 lineStyle: {
    //                     color: 'rgba(160,160,160,0.3)',
    //                 }
    //             },
    //
    //         }
    //         ,
    //         series: [
    //             {
    //                 // name:'简易程序案件数',
    //                 type: 'line',
    //                 areaStyle: {
    //
    //                     normal: {
    //                         type: 'default',
    //                         color: new echarts.graphic.LinearGradient(0, 0, 0, 0.8, [{
    //                             offset: 0,
    //                             color: '#25f3e6'
    //                         }, {
    //                             offset: 1,
    //                             color: '#0089ff'
    //                         }], false)
    //                     }
    //                 },
    //                 smooth: true,
    //                 itemStyle: {
    //                     normal: { areaStyle: { type: 'default' } }
    //                 },
    //                 data: data
    //             }
    //         ]
    //     };
    //
    //     // 使用刚指定的配置项和数据显示图表。
    //     myChart.setOption(option);
    //     window.addEventListener("resize", function () {
    //         myChart.resize();
    //     });
    // }

    function generateRandomData() {
    const data = [];
    const totalHours = 24;
    let total = 0;

    // 控制16点峰值，使用平滑的正弦波来生成数据
    for (let hour = 0; hour < totalHours; hour++) {
        let count = 0;

        // 以16点为中心，使用一个平滑的波动来控制数据
        // 使用Math.sin来实现一个平滑的增减过程
        const amplitude = 150; // 最大波动
        const base = 50; // 基础数据值

        // 使16点时值最大（Amplitude + Base）
        const normalizedHour = (hour - 16) * Math.PI / 12; // 16点是最大值，16时为0，往两边递减
        count = Math.round(base + amplitude * Math.sin(normalizedHour));

        // 保证数据平滑变化
        data.push({
            RKSJ: `${hour}时`,
            count: count
        });

        // 计算累计的总车辆数，确保在365左右
        total += count;
    }

    // 计算差值，调整总数为365左右
    const factor = 365 / total;
    for (let i = 0; i < data.length; i++) {
        data[i].count = Math.round(data[i].count * factor);
    }

    return data;
}

    function generateRandomData() {
    const data = [];
    const totalHours = 24;
    let total = 0;

    // 控制16点峰值，使用平滑的正弦波来生成数据
    for (let hour = 0; hour < totalHours; hour++) {
        let count = 0;

        // 以16点为中心，使用一个平滑的波动来控制数据
        const amplitude = 200; // 增大最大波动幅度
        const base = 50; // 基础数据值，确保不低于0

        // 使16点时值最大（Amplitude + Base）
        const normalizedHour = (hour - 16) * Math.PI / 12; // 16点是最大值，16时为0，往两边递减
        count = Math.round(base + amplitude * Math.sin(normalizedHour));

        // 保证数据不低于0
        if (count < 0) {
            count = 0;
        }

        data.push({
            RKSJ: `${hour}时`,
            count: count
        });

        // 计算累计的总车辆数，确保在365左右
        total += count;
    }

    // 计算差值，调整总数为365左右
    const factor = 365 / total;
    for (let i = 0; i < data.length; i++) {
        data[i].count = Math.round(data[i].count * factor);
    }

    return data;
}

    function generateRandomData() {
    const data = [];
    const totalHours = 24;
    let total = 0;

    // 控制16点峰值，使用平滑的正弦波来生成数据
    for (let hour = 0; hour < totalHours; hour++) {
        let count = 0;

        // 以16点为中心，使用一个平滑的波动来控制数据
        const amplitude = 100; // 增大最大波动幅度
        const base = 20; // 基础数据值，确保不低于0

        // 使16点时值最大（Amplitude + Base）
        const normalizedHour = (hour - 16) * Math.PI / 12; // 16点是最大值，16时为0，往两边递减
        count = Math.round(base + amplitude * Math.sin(normalizedHour));

        // 保证数据不低于0
        if (count < 0) {
            count = 0;
        }

        data.push({
            RKSJ: `${hour}时`,
            count: count
        });

        // 计算累计的总车辆数，确保在365左右
        total += count;
    }

    // 计算差值，调整总数为365左右
    const factor = 365 / total;
    for (let i = 0; i < data.length; i++) {
        data[i].count = Math.round(data[i].count * factor);
    }

    return data;
}

    function generateRandomData() {
        const data = [];
        for (let hour = 0; hour <= 23; hour++) {
            let count = 0;

            // 根据时间设置随机数值
            if (hour >= 14 && hour <= 18) {
                // 14点到18点，数据较大
                count = Math.floor(Math.random() * (100 - 50 + 1)) + 10;
            } else if (hour >= 8 && hour <= 13 || hour >= 19 && hour <= 22) {
                // 早晚时段数据较小
                count = Math.floor(Math.random() * (50 - 20 + 1)) + 2;
            } else {
                // 其他时段设置为更小
                count = Math.floor(Math.random() * (20 - 5 + 1)) ;
            }

            data.push({
                RKSJ: `${hour}时`,
                count: count
            });
        }
    return data;
}

function echarts_3() {
    // 生成模拟数据
    const data6 = generateRandomData();

    // 每时数据
    const data = data6.map(item => {
        return {
            name: item.RKSJ,
            value: item.count
        };
    });

    var myChart = echarts.init(document.getElementById('echarts_3'));

    var option = {
        tooltip: {
            trigger: 'axis'
        },
        legend: {
            orient: 'vertical',
            data: ['车辆数量']
        },
        grid: {
            left: '3%',
            right: '3%',
            top: '8%',
            bottom: '5%',
            containLabel: true
        },
        color: ['#a4d8cc', '#25f3e6'],
        toolbox: {
            show: false,
            feature: {
                mark: { show: true },
                dataView: { show: true, readOnly: false },
                magicType: { show: true, type: ['line', 'bar', 'stack', 'tiled'] },
                restore: { show: true },
                saveAsImage: { show: true }
            }
        },
        calculable: true,
        xAxis: [
            {
                type: 'category',
                axisTick: { show: false },
                boundaryGap: false,
                axisLabel: {
                    textStyle: {
                        color: '#ccc',
                        fontSize: '12'
                    },
                    lineStyle: {
                        color: '#2c3459',
                    },
                    interval: { default: 0 },
                    rotate: 50,
                    formatter: function (params) {
                        var newParamsName = "";
                        var paramsNameNumber = params.length;
                        var provideNumber = 4;
                        var rowNumber = Math.ceil(paramsNameNumber / provideNumber);
                        if (paramsNameNumber > provideNumber) {
                            var tempStr = "";
                            tempStr = params.substring(0, 4);
                            newParamsName = tempStr + "...";
                        } else {
                            newParamsName = params;
                        }
                        return newParamsName;
                    }
                },
                data: ['0时', '1时', '2时', '3时', '4时', '5时', '6时', '7时', '8时', '9时', '10时', '11时', '12时', '13时', '14时', '15时', '16时', '17时',
                    '18时', '19时', '20时', '21时', '22时', '23时']
            }
        ],
        yAxis: {
            type: 'value',
            axisLabel: {
                textStyle: {
                    color: '#ccc',
                    fontSize: '12',
                }
            },
            axisLine: {
                lineStyle: {
                    color: 'rgba(160,160,160,0.3)',
                }
            },
            splitLine: {
                lineStyle: {
                    color: 'rgba(160,160,160,0.3)',
                }
            },
        },
        series: [
            {
                type: 'line',
                areaStyle: {
                    normal: {
                        type: 'default',
                        color: new echarts.graphic.LinearGradient(0, 0, 0, 0.8, [{
                            offset: 0,
                            color: '#25f3e6'
                        }, {
                            offset: 1,
                            color: '#0089ff'
                        }], false)
                    }
                },
                smooth: true,
                itemStyle: {
                    normal: { areaStyle: { type: 'default' } }
                },
                data: data
            }
        ]
    };

    myChart.setOption(option);
    window.addEventListener("resize", function () {
        myChart.resize();
    });
}






    function echarts_4(data3) {
        // 排名
        var myChart = echarts.init(document.getElementById('echarts_4'));

        const data = data3.map(item => {
            return {
                name: item.SFZCKMC,
                value: item.count
            };
        });
        option = {

            tooltip: {
                trigger: 'item',
                formatter: "{b}: <br/>  {c} ({d}%)"
            },

            toolbox: {
                show: false,
                feature: {
                    mark: { show: true },
                    dataView: { show: true, readOnly: false },
                    magicType: {
                        show: true,
                        type: ['pie', 'funnel']
                    },
                    restore: { show: true },
                    saveAsImage: { show: true }
                }
            },
            legend: { //图例组件，颜色和名字
                x: '70%',
                y: 'center',
                orient: 'vertical',
                itemGap: 12, //图例每项之间的间隔
                itemWidth: 20,
                itemHeight: 20,
                icon: 'rect',
                data: ['客', '货'],
                textStyle: {
                    color: [],
                    fontStyle: 'normal',
                    fontFamily: '微软雅黑',
                    fontSize: 18,
                }
            },
            calculable: true,
            series: [

                {
                    name: '收费站口车辆统计',
                    type: 'pie',
                    color: ['#af89d6', '#f5c847', '#ff999a', '#0089ff', '#25f3e6'],
                    radius: [20, 80],
                    center: ['50%', '50%'],
                    roseType: 'radius',
                    data: data
                }
            ]
        };


        // 使用刚指定的配置项和数据显示图表。
        myChart.setOption(option);
        window.addEventListener("resize", function () {
            myChart.resize();
        });
    }

    function echarts_5() {
        // 基于准备好的dom，初始化echarts实例
        var myChart = echarts.init(document.getElementById('echarts_5'));

        var xData = function () {
            var data = ['江苏入', '江苏出','山东入','山东出','安徽入','安徽出'];

            return data;
        }();

        var data = [714,173,129,26,71,13]

        option = {
            // backgroundColor: "#141f56",

            tooltip: {
                show: "true",
                trigger: 'item',
                backgroundColor: 'rgba(0,0,0,0.4)', // 背景
                padding: [8, 10], //内边距
                // extraCssText: 'box-shadow: 0 0 3px rgba(255, 255, 255, 0.4);', //添加阴影
                formatter: function (params) {
                    if (params.seriesName != "") {
                        return params.name + ' ：  ' + params.value + ' 辆';
                    }
                },

            },
            grid: {
                borderWidth: 0,
                top: 20,
                bottom: 35,
                left: 55,
                right: 30,
                textStyle: {
                    color: "#fff"
                }
            },
            xAxis: [{
                type: 'category',

                axisTick: {
                    show: false
                },
                axisLine: {
                    show: true,
                    lineStyle: {
                        color: '#363e83',
                    }
                },
                axisLabel: {
                    inside: false,
                    textStyle: {
                        color: '#bac0c0',
                        fontWeight: 'normal',
                        fontSize: '12',
                    },
                    // formatter:function(val){
                    //     return val.split("").join("\n")
                    // },
                },
                data: xData,
            }, {
                type: 'category',
                axisLine: {
                    show: false
                },
                axisTick: {
                    show: false
                },
                axisLabel: {
                    show: false
                },
                splitArea: {
                    show: false
                },
                splitLine: {
                    show: false
                },
                data: xData,
            }],
            yAxis: {
                type: 'value',
                axisTick: {
                    show: false
                },
                axisLine: {
                    show: true,
                    lineStyle: {
                        color: '#32346c',
                    }
                },
                splitLine: {
                    show: true,
                    lineStyle: {
                        color: '#32346c ',
                    }
                },
                axisLabel: {
                    textStyle: {
                        color: '#bac0c0',
                        fontWeight: 'normal',
                        fontSize: '12',
                    },
                    formatter: '{value}',
                },
            },
            series: [{
                // name: '生师比(%)',
                type: 'bar',
                itemStyle: {
                    normal: {
                        show: true,
                        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                            offset: 0,
                            color: '#00c0e9'
                        }, {
                            offset: 1,
                            color: '#3b73cf'
                        }]),
                        barBorderRadius: 50,
                        borderWidth: 0,
                    },
                    emphasis: {
                        shadowBlur: 15,
                        shadowColor: 'rgba(105,123, 214, 0.7)'
                    }
                },
                zlevel: 2,
                barWidth: '20%',
                data: data,
            },
            {
                name: '',
                type: 'bar',
                xAxisIndex: 1,
                zlevel: 1,
                itemStyle: {
                    normal: {
                        color: '#121847',
                        borderWidth: 0,
                        shadowBlur: {
                            shadowColor: 'rgba(255,255,255,0.31)',
                            shadowBlur: 10,
                            shadowOffsetX: 0,
                            shadowOffsetY: 2,
                        },
                    }
                },
                barWidth: '20%',
                data: [30, 30, 30, 30, 30]
            }
            ]
        }


        // 使用刚指定的配置项和数据显示图表。
        myChart.setOption(option);
        window.addEventListener("resize", function () {
            myChart.resize();
        });
    }
    function echarts_6() {
        // 基于准备好的dom，初始化echarts实例
        var myChart = echarts.init(document.getElementById('echarts_6'));

        var data = {
            "chart": [{
                month: "NO.1",
                value: 600,

            },

                {
                    month: "NO.2",
                    value: 500,

                },

                {
                    month: "NO.3",
                    value: 614,

                },

                {
                    month: "NO.4",
                    value: 442,

                },

                {
                    month: "NO.5",
                    value: 322

                }

            ]
        }


        var xAxisMonth = [],
            barData = [],
            lineData = [];
        for (var i = 0; i < data.chart.length; i++) {
            xAxisMonth.push(data.chart[i].month);
            barData.push({
                "name": xAxisMonth[i],
                "value": data.chart[i].value
            });
            lineData.push({
                "name": xAxisMonth[i],
                "value": data.chart[i].ratio
            });
        }

        option = {
            // backgroundColor: "#020d22",
            title: '',
            grid: {
                top: '10%',
                left: '18%',
                bottom: '3%',
                right:'5%',
                containLabel: true
            },
            tooltip: {
                trigger: 'axis',
                axisPointer: {
                    type: 'none'
                },
                formatter: function(params) {
                    return params[0]["data"].name + "<br/>" + '报警次数: ' + params[1]["data"].value+'次' ;
                }
            },
            xAxis: [{
                type: 'category',
                show: false,
                data: ['NO.1', 'NO.2', 'NO.3', 'NO.4', 'NO.5'],
                axisLabel: {
                    textStyle: {
                        color: '#b6b5ab'
                    }
                }
            },
                {
                    type: 'category',
                    position: "bottom",
                    data: xAxisMonth,
                    boundaryGap: true,
                    // offset: 40,
                    splitLine: {
                        show: false,
                        lineStyle: {
                            color: "rgba(255,255,255,0.2)"
                        }
                    },
                    axisTick: {
                        show: false
                    },
                    axisLine: {
                        show: true,
                        color: "rgba(255,255,255,0.2)"
                    },
                    axisLabel: {
                        textStyle: {
                            color: '#b6b5ab'
                        }
                    }
                }

            ],
            yAxis: [{
                show: true,
                offset: 52,
                splitLine: {
                    show: false,
                    lineStyle: {
                        color: "rgba(255,255,255,0.2)"
                    }
                },
                axisTick: {
                    show: false
                },
                axisLine: {
                    show: true,
                    color: "rgba(255,255,255,0.2)"
                },
                axisLabel: {
                    show: true,
                    color: '#b6b5ab'
                }
            }, {
                show: false,
                type: "value",
                // name: "合格率(%)",
                nameTextStyle: {
                    color: '#ccc'
                },
                axisLabel: {
                    color: '#ccc'
                },
                splitLine: {
                    show: false
                },
                axisLine: {
                    show: true
                },
                axisTick: {
                    show: true
                }
            }],
            color: ['#e54035'],
            series: [{
                name: '训练人次',
                type: 'pictorialBar',
                xAxisIndex: 1,
                barCategoryGap: '-80%',
                // barCategoryGap: '-5%',
                symbol: 'path://d="M150 50 L130 130 L170 130  Z"',
                itemStyle: {
                    normal: {
                        color: function(params) {
                            var colorList = [
                                'rgba(13,177,205,0.8)', 'rgba(29,103,182,0.6)',
                                'rgba(13,177,205,0.8)', 'rgba(29,103,182,0.6)',
                                'rgba(13,177,205,0.8)', 'rgba(29,103,182,0.6)'
                            ];
                            return colorList[params.dataIndex];
                        }
                    },
                    emphasis: {
                        opacity: 1
                    }
                },
                data: barData,
            },
                {
                    symbol: 'image://data:image/png;base64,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',
                    symbolSize: 42,
                    name: "完成率",
                    type: "line",
                    yAxisIndex: 1,
                    data: lineData,
                    itemStyle: {
                        normal: {
                            borderWidth: 5,
                            color: {
                                colorStops: [{
                                    offset: 0,
                                    color: '#821eff'
                                },

                                    {
                                        offset: 1,
                                        color: '#204fff'
                                    }
                                ],
                            }
                        }
                    }
                }
            ]
        }


        // 使用刚指定的配置项和数据显示图表。
        myChart.setOption(option);
        window.addEventListener("resize",function(){
            myChart.resize();
        });
    }

    function echarts_7(data6) {
        const dataA = [100, 150, 200, 180, 220, 250]; // 地区 A 的车流量数据
        const dataB = [120, 170, 190, 210, 240, 260]; // 地区 B 的车流量数据
        const dataC = [80, 130, 180, 160, 200, 230];  // 地区 C 的车流量数据
        const timeAxis = ['9:00', '9:10', '9:20', '9:30', '9:40', '9:50']; // 时间坐标

        // ECharts 的配置项
        const option = {
            title: {
                text: '三个地区每十分钟车流量堆叠折线图'
            },
            tooltip: {
                trigger: 'axis',
                axisPointer: {
                    type: 'cross'
                }
            },
            legend: {
                data: ['地区A', '地区B', '地区C']
            },
            xAxis: {
                type: 'category',
                boundaryGap: false,
                data: timeAxis
            },
            yAxis: {
                type: 'value'
            },
            series: [
                {
                    name: '地区A',
                    type: 'line',
                    stack: '总量',
                    data: dataA
                },
                {
                    name: '地区B',
                    type: 'line',
                    stack: '总量',
                    data: dataB
                },
                {
                    name: '地区C',
                    type: 'line',
                    stack: '总量',
                    data: dataC
                }
            ]
        };

        myChart.setOption(option);
        window.addEventListener("resize", function () {
            myChart.resize();
        });
    }

})

