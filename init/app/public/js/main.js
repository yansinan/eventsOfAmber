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

// 查找控件的父级form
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
// 创建meta表单有更新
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

// 编辑meta.list(增删)
function updateListMetas(idMetaOwner,data){
    fetch(new Request(`/update/${idMetaOwner}`),{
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
document.eChangeSelectListMetas=function(e){
    const $t=e.currentTarget;
    const idSelected=$t.value;
    if(!idSelected)return;
    // 组装list的变化
    const idx=$t.dataset.idx || -1;
    const idMetaOwner=$t.dataset.idMeta;
    let data={};
    // 新增
    if(!idx || idx==-1){
        data={
            $push:{"list":idSelected},
        }
    }else{
        // 修改
        data={
            $set:{
                ["list."+idx]:idSelected,
            }
        }
    }
    debugger;
    updateListMetas(idMetaOwner,data)

}

// 创建气泡按钮
document.funCreatePopperBn=function(idForm){
    const $bn=document.querySelector(`#${idForm} .btnIcon`);
    const $pop=document.querySelector(`#${idForm} .input-group.popEdit`);
    // Pass the button, the tooltip, and some options, and Popper 
    $bn.pop=Popper.createPopper($bn, $pop, {
        placement: 'auto',
        modifiers: [
            {
                name: 'offset',
                options: {
                    offset: [0, 8],
                },
            },
        ],
    });
}

// Button popover触发
document.eClickBnPopover=function(strTarget){
    const event=window.event;
    const $t=event.currentTarget;
    $t.classList.toggle('stateOn');

    strTarget=$t.dataset.bsTarget;
    $t.pop.update();
    document.querySelector(strTarget).classList.toggle('show');
}

// Button collapse触发
document.eClickBnCollapse=function(strTarget){
    const event=window.event;
    event.currentTarget.classList.toggle('stateOn');
    // var bsCollapse = bootstrap.Collapse.getOrCreateInstance(event.currentTarget);
    const $target=document.querySelector(strTarget);
    // var bsCollapse = bootstrap.Collapse.getOrCreateInstance(event.currentTarget);
    // $target.classList.toggle('show');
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