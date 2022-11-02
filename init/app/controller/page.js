'use strict';

const Controller = require('egg').Controller;


class HomeController extends Controller {
  // 添加页
  async list() {
    const { ctx } = this;
    const {p}=ctx.query;
    // 页面数据
    let pageData={
      player:{
        // src:"/api/video/"+bvid+"?p="+p+"&qn=16",
      }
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
