'use strict';

const BaseController = require('./meta.js');
const moment=require("moment");
const _ = require('lodash');

class HomeController extends BaseController {

  // 添加|更新
  async set(){
    const { ctx } = this;
    let {model,id}=ctx.params;

    let SERVICE=false;
    try{
      SERVICE=this._getService(model);
    }catch(e){
      debugger
      throw e;
    }
    // 验证上传的数据
    const data=ctx.request.body;
    if (_.isEmpty(data)) {
      throw new Error('[controller.event.set]没有上传数据data='+data);
    }


    // if(_.isEmpty(resSet) || _.isEmpty(resSet._id)){
    //   throw new Error('[controller.event.set]从模板创建空event失败resSet='+JSON.stringify(resSet));
    // }
    let idMetaOwner=_id || payload._id || false;


    // // 根据模板创建event.list[log->feeling]
    // let listLogsInEventToSet=resParent.list.map((v,idx)=>{
    //   let metaData={
    //     // _id:idOfIndex,
    //     name:v.name,
    //     // value:
    //     // list:[idMetaOwner],
    //     parent:v._id,
    //   }
    //   let idOfIndex=undefined;
    //   if(!_.isEmpty(data.list) && Array.isArray(data.list)){
    //     // 如果data.list[idx]是对象，则直接合并
    //     if(typeof(data.list[idx])=="object"){
    //       metaData=Object.assign({},metaData,data.list[idx]); 
    //     }else{
    //       idOfIndex=data.list[idx]._id || (typeof(data.list[idx]) == "string" ? data.list[idx] : false) || undefined;
    //       // 合并数据
    //       metaData=Object.assign({},metaData,{
    //         _id:idOfIndex
    //       })
    //     }
    //   }
    //   return metaData;
    // })
    // // 创建这些logs
    // let resUpdateEle=await this.ctx.service.log.setMany(query,listLogsInEventToSet,{});
    // let listLogsInEvent=[]
    // // 新logs._id添加到metaOwner.list
    // let listIdsToSet=listLogsInEvent.map(v=>(v._id));
    // data.list=listIdsToSet;


    // 区分添加||编辑
    // // 判断是否新增？
    // let isNew=_.isEmpty(data._id) && _.isEmpty(idMetaOwner)
    // if(isNew){
    //   // 新增meta
    //   res=await SERVICE.add(data);
    // }else{
    //   // 编辑非新增 确认库里有id
    //   // 验证idMetaOwner
    //   let resQuery=await SERVICE.getById(idMetaOwner);

    //   if(_.isEmpty(resQuery._id)){
    //     debugger;
    //     throw new Error(`[controller.meta.set]id=${controller.meta}不存在`);
    //   }
    //   // 更新metaOwner
    //   res=await SERVICE.update(idMetaOwner,data);     
    // }     
    // // 获取完整的metaOwner
    // res=await SERVICE.getById(idMetaOwner);

    let res={error:true};
    try{
      debugger
      res=await SERVICE.set(idMetaOwner,data,{},{})
    }catch(e){
      debugger;
    }
    // debugger;
    if(!res.errors){
      ctx.body={
        status:200,
        dom:"",
        res,
      }
    }else{
      debugger;
    }
  }
  
  // list操作
  // 添加|更新
  async addList(){
    const { ctx } = this;
    let {model,id}=ctx.params;
    let idMetaOwner=id;
    if(!idMetaOwner){
      debugger;
      ctx.throw(`[api.meta.addList]没有idMetaOwner,${ctx.params}`);
    }
    // 确认model,为后面取service
    model=model || "event";
    model=model.toLowerCase();
    
    // ctx.query;
    // ctx.request.body //
    const SERVICE=ctx.service[model];
    const data=ctx.request.body;
    // 先添加元素
    let resAddElement={errors:true,};
    resAddElement=await SERVICE.add(data);
    if(!resAddElement){
      debugger;
      ctx.throw(`[api.meta.addList]添加元素失败,${data},${resAddElement}`);
    }

    // 更新metaOwner
    let resUpdate={errors:true,};
    let dataPushToList={
        $push:{"list":resAddElement._id},
    }
    resUpdate=await SERVICE.update(idMetaOwner,dataPushToList);
    // debugger;
    if(!resUpdate.errors){
      ctx.body={
        status:200,
        dom:"",
        res:{
          resUpdate,
          resAddElement,
        },
      }
    }else{
      debugger;
    }
  }
  // 添加|更新
  async setList(){
    const { ctx } = this;
    ctx.params.model=ctx.params.model || "event";
    let {model,id,idElement}=ctx.params;

    // 区分添加||编辑
    let res={error:true};
    let idMetaOwner=id;

    // metaOwner部分
    try{
      res=await this.set();
    }catch(e){
      throw new Error(`[controller.event.setList]更新|添加metaOwner,res=${JSON.stringify(res)}`);
      debugger;
    }

    // list部分：
    if(!_.isEmpty(data.list)){


    }

    // 获取完整的metaOwner



    // 先添加元素
    let resElement={errors:true,};
    resElement=await SERVICE.update(data._id,data);
    if(!resElement){
      debugger;
      ctx.throw(`[api.meta.setList]添加元素失败,${data},${resElement}`);
    }

    // meta数据
    let resMeta=await SERVICE.get({
      query:{_id:idMetaOwner},
    });
    if(!resMeta){
      debugger;
      ctx.throw(`[api.meta.setList]查询元素失败,${data},${resMeta}`);
    }
    // list筛选可用的ids
    let listIdAvailables=resMeta._doc.list.map(v=>(v._id)); 
    console.log(`[api.meta.setList]检索idMeta=${idMetaOwner},resMeta=`,resMeta._doc,`listAvailables=`,listIdAvailables)
    // 更新metaOwner
    let index=listIdAvailables.findIndex(v=>(idElement==v));
    if(index==-1){
      debugger;
      ctx.throw(`[api.meta.setList]检索list.index失败,${listIdAvailables},${resMeta}`);
    }
    let dataToList={
        list:listIdAvailables,
        // $push:{"list":resAddElement._id},
        // $set:{
        //   ["list."+index]:resElement._id,
        // },
        // $pull:{
        //   list:resElement._id,
        // }
    }
    ctx.logger.info(`[api.meta.setList]更新idMeta=${idMetaOwner},data=${data},list=${dataToList}`)
    let resUpdate={errors:true,};
    resUpdate=await SERVICE.update(idMetaOwner,dataToList);

    // 检索新结果
    let resAfter=await SERVICE.get({query:{_id:idMetaOwner}});
    console.log(`[api.event.setList]更新idMeta=${idMetaOwner},resBefore`,resUpdate._doc,`resAfter=`,resAfter._doc)

    if(!res.errors){
      ctx.body={
        status:200,
        dom:"",
        res:{
          resUpdate,
          resElement,
        },
      }
    }else{
      debugger;
    }
  }
  // // 添加|更新
  // async delList(){
  //   const { ctx } = this;
  //   let {model,id,idElement}=ctx.params;
  //   let idMetaOwner=id;
  //   if(!idMetaOwner || !idElement){
  //     debugger;
  //     ctx.throw(`[api.meta.setList]没有idMetaOwner || idElement,${ctx.params}`);
  //   }
  //   // 删除meta
  //   let targetIds = idElement || ctx.query.idElement || [];
  //   let resDelMeta=await this.service.meta.removes(ctx,targetIds);
  //   if(!resDelMeta){
  //     debugger;
  //     ctx.throw(`[api.meta.setList]删除元素失败,${resDelMeta}`);
  //   }

  //   // meta数据
  //   let resMeta=await this.service.meta.get({query:{_id:idMetaOwner}});
  //   if(!resMeta){
  //     debugger;
  //     ctx.throw(`[api.meta.setList]查询元素失败,${resMeta}`);
  //   }
  //   // 更新metaOwner
  //   let dataToList={
  //       $pull:{
  //         list:idElement,
  //       }
  //   }
  //   ctx.logger.info(`[api.meta.setList]更新idMeta=${idMetaOwner},list=${dataToList}`)
  //   let resUpdate={errors:true,};
  //   resUpdate=await this.service.meta.update(idMetaOwner,dataToList);

  //   if(!resUpdate.errors){
  //     ctx.body={
  //       status:200,
  //       dom:"",
  //       res:{
  //         resMeta,
  //         resUpdate,
  //         resDelMeta,
  //       },
  //     }
  //   }else{
  //     debugger;
  //   }
  // }
}

module.exports = HomeController;
