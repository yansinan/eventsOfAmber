// 点击播放视频
document.eBnRemoveEvent = function(id){
    // document.ws && document.ws.command("getCollection",[bvid]);
    fetch(new Request(`/events/remove/${id}`)).then(response => {
        return response.text();
    }).then(res => {
        // 在这个then里面我们能拿到最终的数据
        let objData=JSON.parse(res);
        if(objData.status==200){
            console.log("res::",objData);
            debugger;
            // {# 播放器跳转 #}
            window.location=window.location;
            // let domToAppend=document.createRange().createContextualFragment(objData.dom);
            // 替换dom
            // let $serachResult=window.$serachResult;
            // $serachResult.replaceChildren(domToAppend)
        }
    })
}
// // 获取日期&时间
// document.funGetDateTime=function($container){
//     if(!$container || !$container.querySelector)debugger;
//     $container=$container || document;
//     let $date=$container.querySelector(".dateTimePicker input.date") // || window.dateNewEvent
//     let $time=$container.querySelector(".dateTimePicker input.time") // || window.timeNewEvent
//     if(!$date || !$time)debugger;
//     debugger;
//     let date=$date.value || false;
//     let time=$time.value || false;
//     return new Date(date+" "+time);
// }
document.getFormParent=function($t){
    let $parent=$t.parentNode;
    let $formParent=false;
    while($parent){
        if($parent.nodeName=="FORM"){
            // debugger
            $formParent=$parent;
            break; 
        }
        $parent=$parent.parentNode;
    }
    return $formParent;
}
// 通过表单获取
document.funGetForm=function(strNameForm){
    const $form = document.getElementById(strNameForm);
    var formData = new FormData($form)
    const objData={}
    for(var pair of formData.entries()) {
        console.log(pair[0]+ ', '+ pair[1]);
        objData[pair[0]]=pair[1];
    }
    // 添加日期时间信息
    // formData.append("date",document.funGetDateTime())
    debugger;
    return objData;
}
// 表单有更新
document.eChangeForm=function(idForm){
    const $target=window.event.currentTarget;
    const $form=document.getFormParent($target);
    // debugger;
    idForm= idForm || ($form && $form.id);
    if(!idForm)debugger;
    let data=document.funGetForm(idForm);
    data.dateTime=data.date+" "+data.time;
    data._id=idForm;
    return data;
}
// 点选情绪量级
document.eRadioFeeling = function(level){
    // document.ws && document.ws.command("getCollection",[bvid]);
    // let target=window.event.currentTarget;
    // let id=target.id;
    // level
    // let data=document.funGetForm("newFeeling");
    let data=document.eChangeForm();
    debugger;
    fetch(new Request(`/events/add/${data._id}`),{
        method: 'post',
        body: JSON.stringify(data),
        headers: {
            'Content-Type': 'application/json'
        }
    }).then(response => {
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

// // 定时器实时更新时间
// setInterval(()=>{
//     let d=new Date();
//     let month=d.getMonth()
//     if (month < 10) {
//         month = `0${month}`;
//     }
//     let date=d.getDate();
//     if (date < 10) {
//         date = `0${date}`;
//     }
//     window.dateNewEvent.value=`${d.getFullYear()}-${month}-${date}`
//     let HH=d.getHours();
//     HH=HH<10?`0${HH}`:HH;
//     let mm=d.getMinutes();
//     mm=mm<10?`0${mm}`:mm;

//     window.timeNewEvent.value=`${HH}:${mm}`
// },1000)