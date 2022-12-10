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
      objDateTimeNow:{
        strDateNow:moment().format("YYYY-MM-DD"),
        strTimeNow:moment().format("HH:mm"),
        strDateTimeNow:moment().format("YYYY-MM-DD HH:mm"),
      }
    }
    
    // 读取收藏的专辑
    // pageData.listFavorites=await this.service.favorites.getFavorites("amber");

    // const testDB=await this.service.meta.create({name:"ipad情绪"});
    let payload = ctx.query;

    // 查找顶级数据，分类；
    pageData.listTypes= await this.service.meta.listTop();

    // 查找Logs清单
    pageData.listLogs=await this.service.meta.listChildrenOf("Log");
    // 查找Template清单
    pageData.listTemplates=await this.service.meta.listChildrenOf("Template");

    // 查找Event清单
    // pageData.listEvents=await this.service.meta.listChildrenOf("Event");
    pageData.listEvents=await this.service.event.listChildrenOf("efVGdFvLmP");//看Ipad节目

    let res=await this.service.meta.list(payload, {
      // query: {},
      searchKeys: ['name', '_id', 'value',"parent"],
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

}

module.exports = HomeController;
