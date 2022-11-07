// const net=include() ("./net.js")
import {net, getFormParent,funGetFormData, funGetFormDataById } from './net.mjs';
// 点击删除
document.eBnRemoveEvent = async function(id){
    // document.ws && document.ws.command("getCollection",[bvid]);
    let res=await net.get(`/api/meta/remove/${id}`)
    if(res.status==200){
        // {# 播放器跳转 #}
        window.location=window.location;
        // let domToAppend=document.createRange().createContextualFragment(objData.dom);
        // 替换dom
        // let $serachResult=window.$serachResult;
        // $serachResult.replaceChildren(domToAppend)
    }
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





// 选择parent列表项,
document.eChangeSelctParent=function(e){
    const $t=e.currentTarget;
    const idSelected=$t && $t.value;
    if(!idSelected)debugger
    // 根据idMeta判断是否为新增
    const isNew=$t.dataset.idMeta ? true :false;
    if(isNew){ //新增list

    }else{ //编辑list

    }
    // 展开
    // document.createPopover($ref,$pop);
    // $bn.pop.state.elements.popper

}

// // 选择list中的某一项的parent时触发，判断时新增或修改；
// document.eChangeSelectListMetas=function(e){
//     const $t=e.currentTarget;
//     const idSelected=$t.value;
//     if(!idSelected)return;
//     // 组装list的变化
//     const idx=$t.dataset.idx || -1;
//     const idMetaOwner=$t.dataset.idMeta;
//     let data={};
//     // 新增
//     if(!idx || idx==-1){
//         data={
//             $push:{"list":idSelected},
//         }
//     }else{
//         // 修改
//         data={
//             $set:{
//                 ["list."+idx]:idSelected,
//             }
//         }
//     }
//     debugger;
// 编辑meta.list(增删)
//      let res=await net.post(`/api/meta/update/${idMetaOwner}`,data)
// }

// editMeta表达提交
document.eSubmitEditMeta=async function(e){
    const $form=e.currentTarget.form;
    const api=$form.action;
    // 获取数据
    let data=funGetFormData($form);
    let idForm=$form.id || false;
    // data.dateTime=data.date+" "+data.time;
    // data._id=idForm;
    let res=false;
    console.log(`[eSubmitEditMeta][api=${api}],`,data)
    res=await net.post(api,data)
    console.log(`[eSubmitEditMeta][api=${api}],`,res)
    $form.dispatchEvent(new CustomEvent("META_SET_COMPLETE",{detail:res}));
    // debugger;
    // // 新增
    // if(idForm){
    //     console.log(`[eSubmitEditMeta][api=${api}],`,data)
    //     res=await net.post(api,data)
    //     $form.dispatchEvent(new CustomEvent("META_SET_COMPLETE",res));
    //     debugger;
    // }else{ // 编辑
    //     res=await net.post(api,data)
    //     debugger;
    // }
    
    e.preventDefault();
    return false;
}
// 给list添加meta成功
document.eCompleteTemplateAddList=function(e){
    let res=e;
    debugger;
}

// 创建气泡按钮
document.createPopover=function($ref,$pop){
    // Pass the button, the tooltip, and some options, and Popper 
    $ref.pop=Popper.createPopper($ref, $pop, {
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
    // 添加开关动作
    $ref.pop.toggle=function(){
        $ref.pop.update();
        $ref.pop.state.elements.popper.classList.toggle('show');
    }
    $ref.popToggle=function(){
        $ref.classList.toggle('stateOn');
        $ref.pop && $ref.pop.toggle && $ref.pop.toggle();
    } 
    // $ref.pop.state.elements.popper
}
document.funCreatePopperBn=function(idForm){
    const $ref=document.querySelector(`#${idForm} .btnIcon`);
    const $pop=document.querySelector(`#${idForm} .input-group.popEdit`);
    document.createPopover($ref,$pop);
}

// // Button popover触发
// document.eClickBnPopover=function(strTarget){
//     const event=window.event;
//     const $t=event.currentTarget;
//     $t.classList.toggle('stateOn');
//     $t.pop && $t.pop.toggle && $t.pop.toggle();
//     // strTarget=$t.dataset.bsTarget;
//     // $t.pop.update();
//     // document.querySelector(strTarget).classList.toggle('show');
// }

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
    
    // 读取父级表单的数据更新
    const $target=window.event.currentTarget;
    const $form=getFormParent($target);

    let data=funGetFormData($form);
    data.dateTime=data.date+" "+data.time;
    data._id=idForm;
    // let data=document.eChangeForm();
    let res=net.post(`/api/events/add/${data._id}`,data)
    debugger;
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