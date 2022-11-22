// document.net=document.net || {}
import {net, getFormParent,funGetFormData, funGetFormDataById } from './net.mjs';

const editMeta={
    // 点击删除
    eBnRemoveEvent : async function(id){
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
    },
    // 选择parent列表项,
    eChangeSelctParent:function(e){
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

    },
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
    eSubmitEditMeta:async function(e){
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
    },
    // 给list添加meta成功
    eCompleteTemplateAddList:function(e){
        let res=e;
        debugger;
    },
}

export { editMeta};