 let url = "http://ip-api.com/json/?lang=zh-CN";

$httpClient.get(url, function(error, response, data){
    let panel = {
        title: "🌐 网络状态",
        icon: "network",
        "icon-color": "#3498db"
    };

    if (error) {
        panel.content = "获取 IP 信息失败\n请检查网络连接";
    } else {
        let info = JSON.parse(data);
        panel.content = `出口 IP : ${info.query}\n运营商 : ${info.isp}\n位置 : ${info.country} - ${info.city}`;
    }
    $done(panel);
});