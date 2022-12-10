// document.net=document.net || {}
import {net, getFormParent,funGetFormData, funGetFormDataById } from './net.mjs';

const editLog={

    // editLog获取父组件
    getParentEvent:function($now){
        const $formLog=getFormParent($now);
        let dataLog=funGetFormData($formLog);
        // TODO::硬写的结构关系（子一级），待优化
        const $containerEvent=$formLog.parentNode;
        return $containerEvent;
    },
    // editLog中子组件变化
    getListDataLogs:function($containerEvent){
        let $listForms=$containerEvent.querySelectorAll("form");
        $listForms=Array.from($listForms);

        // 每个log组件以form为单位，汇总数据
        let listDataLogs=$listForms.map($form=>(funGetFormData($form)));
        return listDataLogs;
    },
    eDateTimeChange:function (e){
        const $target = e.currentTarget;
        const $parent = $target.parentNode;
        const $date=$parent.querySelector(".date");
        const $time=$parent.querySelector(".time");


        const $dateTime=$parent.querySelector(".dateTime");
        if($dateTime && $date && $time)$dateTime.value=$date.value+" "+$time.value;
        // debugger;
    },
    // 点选情绪量级
    eRadioFeeling : async function(level){
        // document.ws && document.ws.command("getCollection",[bvid]);
        // let target=window.event.currentTarget;
        // let id=target.id;
        // level
        
        // 读取父级表单的数据更新
        const $target=window.event.currentTarget;
        // const $form=getFormParent($target);
        // let data=funGetFormData($form);
        // data.dateTime=data.date+" "+data.time;

        // data._id=idForm;
        // let data=document.eChangeForm();
        // let res=net.post(`/api/events/add/${data._id}`,data)
        const $containerEvent=this.getParentEvent($target)
        let listDataLogs = this.getListDataLogs($containerEvent);
        if(!listDataLogs || ! listDataLogs.length>0 )debugger;
        
        // 服务器
        let idEvent=$containerEvent.dataset.idEvent || undefined;
        let objData={
            id:idEvent,
            parent:$containerEvent.dataset.idTemplate,
            list:listDataLogs,
        }
        try{
            let res=await net.post("/api/event/set/"+(idEvent?idEvent:""),objData);
        }catch(e){
            debugger;
        }
        
    }
}

export { editLog};