// 点击播放视频
document.eBnRemoveEvent = function(id){
    // {# 播放器跳转 #}
    // window.location=href;
    // document.ws && document.ws.command("getCollection",[bvid]);
    fetch(new Request(`/events/remove/${id}`)).then(response => {
        return response.text();
    }).then(res => {
        // 在这个then里面我们能拿到最终的数据
        let objData=JSON.parse(res);
        if(objData.status==200){
            console.log("res::",objData);
            // let domToAppend=document.createRange().createContextualFragment(objData.dom);
            // 替换dom
            // let $serachResult=window.$serachResult;
            // $serachResult.replaceChildren(domToAppend)
        }
    })
}