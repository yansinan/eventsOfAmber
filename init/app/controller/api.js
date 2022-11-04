'use strict';

const Controller = require('egg').Controller;
const moment=require("moment");

class HomeController extends Controller {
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

    // const testDB=await this.service.meta.create({name:"ipad情绪"});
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
    id=id || "";
    // 确认model,为后面取service
    model=model || "Meta";
    model=model.toLowerCase();
    
    // ctx.query;
    // ctx.request.body //
    const data=ctx.request.body;
    let res={errors:true,};
    // 判断是否新增？
    let listAction=data._id ? data._id.split("new") : ["",model];
    let isNew=listAction.length>1 && listAction[0]=="";
    // 新增meta
    if(isNew){
      // let type=listAction[1];
      res=await this.service[model].add(data);
    }else{
      // 非新增 确认库里有id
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
  // 更新
  async update(){
    const { ctx } = this;
    let {id}=ctx.params;
    
    if(!id)throw Error("api.update没有指定id");
    // 确认id有效;
    let resFind=await this.service.meta.get({
      query:{
        _id:id,
      }
    })
    if(!resFind || !resFind._id)throw Error(`数据库中未找到[id:${id}]`);
    const model=resFind && resFind.parent && resFind.parent.value ? resFind.parent.value : "meta";
    // ctx.query;
    // ctx.request.body //
    const data=ctx.request.body;
    let res={errors:true,};
    // debugger;

    res=await this.service.meta.update(id,data);
    
    // debugger;
    if(!res.errors){
      ctx.body={
        status:200,
        dom:"",
        res,
      }
    }
  }
  // 删除
  async remove(){
    const { ctx } = this;
    const {id}=ctx.params;
    
    let targetIds = id || ctx.query.ids || [];
    let res=await this.service.meta.removes(ctx,targetIds);
    if(res.ok==1){
      ctx.body={
        status:200,
        dom:"",
        res,
      }
    }

  }
}

module.exports = HomeController;
