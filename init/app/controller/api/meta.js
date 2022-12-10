'use strict';

const Controller = require('egg').Controller;
const moment=require("moment");
const _ = require('lodash');

class HomeController extends Controller {
  _getService(model){
    // 确认model,为后面取service
    model=model || "meta";
    model=model.toLowerCase();
    const SERVICE=this.ctx.service[model];
    if (_.isEmpty(SERVICE)) {
      throw new Error('[controller.meta.set]没有service.'+model);
    }
    return SERVICE;
  }
  // 添加页
  async list() {
    const { ctx } = this;
    const {p}=ctx.query;
    // 页面数据
    let pageData={
      player:{
        // src:"/api/video/"+bvid+"?p="+p+"&qn=16",
      },
      strDateNow:moment().format("YYYY-MM-DD"),
      strTimeNow:moment().format("HH:mm"),
    }
    
    // 读取收藏的专辑
    // pageData.listFavorites=await this.service.favorites.getFavorites("amber");

    let payload = ctx.query;
    let res=await this.service.meta.list(payload, {
      // query: {},
      searchKeys: ['name', '_id', 'date', 'discription'],
    });
    pageData.resDB=res.docs;
    // debugger;

    // 模板路径  //process.cwd() + 
    //console.log(process.cwd());///home/node/init
    // 渲染
    try {
        await ctx.render("main.nj", pageData);
    } catch (err) {
      debugger
      ctx.throw(500,"模板渲染错误");
    }
  }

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
      throw new Error('[controller.meta.set]没有上传数据');
    }
    
    let idMetaOwner=id || data._id || false;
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
    }
  }

  // // list处理,必须有idMetaOwner
  // async list(){
  //   const { ctx } = this;
  //   let {model,id}=ctx.params;
    
  //   let SERVICE=false;
  //   try{
  //     SERVICE=this._getService(model);
  //   }catch(e){
  //     debugger
  //     throw e;
  //   }
    
  //   // 验证上传的数据
  //   const data=ctx.request.body;
  //   if (_.isEmpty(data)) {
  //     throw new Error('[controller.meta.set]没有上传数据');
  //   }
  //   // 必须有idMetaOwner
  //   let idMetaOwner=id || data._id || false;
  //   if(_.isEmpty(idMetaOwner)){
  //     throw  new Error('[controller.meta.set]没有上传数据');
  //   }

  //   // 检查list有数据，且为数组
  //   if(!_.isEmpty(data.list) && Array.isArray(data.list)){
  //     // 如果list为字符串
  //       // 检查数据库里id是否存在
  //       // 存在则更新为新id 
  //       // 不存在删除
  //     // 如果list为对象，直接[log].set
  //     let listObjs=data.list.filter(v=>(typeof(v)=="object"));


  //     // 组装新list
  //     let listAllIds=data.list.filter(v=>{
  //       return v._id || (typeof(v) =="string" ? v : false);
  //     }).map(v=>(v._id || v));
  //     // 最终更新到metaOwner
  //   }
  // }
  
  // // 更新
  // async update(){
  //   const { ctx } = this;
  //   let {id}=ctx.params;
    
  //   if(!id)throw Error("api.update没有指定id");
  //   // 确认id有效;
  //   let resFind=await this.service.meta.get({
  //     query:{
  //       _id:id,
  //     }
  //   })
  //   if(!resFind || !resFind._id)throw Error(`数据库中未找到[id:${id}]`);
  //   const model=resFind && resFind.parent && resFind.parent.value ? resFind.parent.value : "meta";
  //   // ctx.query;
  //   // ctx.request.body //
  //   const data=ctx.request.body;
  //   let res={errors:true,};
  //   // debugger;

  //   res=await this.service.meta.update(id,data);
    
  //   // debugger;
  //   if(!res.errors){
  //     ctx.body={
  //       status:200,
  //       dom:"",
  //       res,
  //     }
  //   }
  // }
  
  // 删除
  async remove(){
    const { ctx } = this;
    const {id}=ctx.params;
    
    let targetIds = id || ctx.query.ids || [];
    // 检索是否有关联,并清理
    let resMetaRefs=await this.service.meta.list({pageSize:0},{
      query:{
        list:targetIds
      }
    })
    resMetaRefs=JSON.parse(JSON.stringify(resMetaRefs));
    const listMetas=resMetaRefs.docs;
    let listIdOwners=listMetas.map(v=>(v._id));
    // let listCleanUp=listMetas.map(async function(meta){
    //   try{
    //     let resUpdate=await ctx.service.meta.update(meta._id,{
    //       $pull:{
    //         list:targetIds,
    //       }
    //     })
    //     // let resMeta=await ctx.service.get({query:{_id:meta._id}})
    //     return listMetas.list;
    //   }catch(e){
    //     debugger;
    //   }
    // })
    console.warn("关联",targetIds,"有",listMetas.length,"个=>","list:targetIds",targetIds,listIdOwners)

    // 删除
    let res=false;
    try{
      res=await this.service.meta.removes(ctx,targetIds,"_id",true);
    }catch(e){
      debugger;
    }
    console.warn("删除结果",res)
    if(res.ok==1){
      ctx.body={
        status:200,
        dom:"",
        res,
      }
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
    // model=model || "Meta";
    // model=model.toLowerCase();
    
    // ctx.query;
    // ctx.request.body //
    const data=ctx.request.body;
    // 先添加元素
    let resAddElement={errors:true,};
    resAddElement=await this.service.meta.add(data);
    if(!resAddElement){
      debugger;
      ctx.throw(`[api.meta.addList]添加元素失败,${data},${resAddElement}`);
    }

    // 更新metaOwner
    let resUpdate={errors:true,};
    let dataPushToList={
        $push:{"list":resAddElement._id},
    }
    resUpdate=await this.service.meta.update(idMetaOwner,dataPushToList);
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
    debugger;// 這裏應該棄用了
    const { ctx } = this;
    let {model,id,idElement}=ctx.params;
    let idMetaOwner=id;
    if(!idMetaOwner || !idElement){
      debugger;
      ctx.throw(`[api.meta.setList]没有idMetaOwner || idElement,${ctx.params}`);
    }
    // 确认model,为后面取service
    // model=model || "Meta";
    // model=model.toLowerCase();
    
    // ctx.query;
    // ctx.request.body //
    const data=ctx.request.body;
    if(!data._id){
      debugger;
      ctx.throw(`[api.meta.setList]没有data._id,${data}`);
    }
    // 先添加元素
    let resElement={errors:true,};
    resElement=await this.service.meta.update(data._id,data);
    if(!resElement){
      debugger;
      ctx.throw(`[api.meta.setList]添加元素失败,${data},${resElement}`);
    }

    // meta数据
    let resMeta=await this.service.meta.get({query:{_id:idMetaOwner}});
    if(!resMeta){
    }
    // 更新metaOwner
    let index=resMeta.list.findIndex(v=>(idElement==v._doc._id));
    if(index==-1){
      debugger;
      ctx.throw(`[api.meta.setList]检索list.index失败,${resMeta.list},${resMeta}`);
    }
    let dataToList={
        // $push:{"list":resAddElement._id},
        $set:{
          ["list."+index]:resElement._id,
        },
        // $pull:{
        //   list:resElement._id,
        // }
    }
    ctx.logger.info(`[api.meta.setList]更新idMeta=${idMetaOwner},data=${data},list=${dataToList}`)
    let resUpdate={errors:true,};
    resUpdate=await this.service.meta.update(idMetaOwner,dataToList);

    if(!resUpdate.errors){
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
    // 添加|更新
  async setList(){
    const { ctx } = this;
    let {model,id,idElement}=ctx.params;
    let idMetaOwner=id;
    if(!idMetaOwner || !idElement){
      debugger;
      ctx.throw(`[api.meta.setList]没有idMetaOwner || idElement,${ctx.params}`);
    }
    // 确认model,为后面取service
    // model=model || "Meta";
    // model=model.toLowerCase();
    
    // ctx.query;
    // ctx.request.body //
    const data=ctx.request.body;
    if(!data._id){
      debugger;
      ctx.throw(`[api.meta.setList]没有data._id,${data}`);
    }
    // 先添加元素
    let resElement={errors:true,};
    resElement=await this.service.meta.update(data._id,data);
    if(!resElement){
      debugger;
      ctx.throw(`[api.meta.setList]添加元素失败,${data},${resElement}`);
    }

    // meta数据
    let resMeta=await this.service.meta.get({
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
    resUpdate=await this.service.meta.update(idMetaOwner,dataToList);

    // 检索新结果
    let resAfter=await this.service.meta.get({query:{_id:idMetaOwner}});
    console.log(`[api.meta.setList]更新idMeta=${idMetaOwner},resBefore`,resUpdate._doc,`resAfter=`,resAfter._doc)

    if(!resUpdate.errors){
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
