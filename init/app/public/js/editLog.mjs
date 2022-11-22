// document.net=document.net || {}
import {net, getFormParent,funGetFormData, funGetFormDataById } from './net.mjs';

const editLog={
    // 点选情绪量级
    eRadioFeeling : function(level){
        // document.ws && document.ws.command("getCollection",[bvid]);
        // let target=window.event.currentTarget;
        // let id=target.id;
        // level
        
        // 读取父级表单的数据更新
        const $target=window.event.currentTarget;
        const $form=getFormParent($target);

        let data=funGetFormData($form);
        data.dateTime=data.date+" "+data.time;
        // data._id=idForm;
        // let data=document.eChangeForm();
        // let res=net.post(`/api/events/add/${data._id}`,data)
        debugger;
    }
}

export { editLog};