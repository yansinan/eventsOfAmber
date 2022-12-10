/*
 * @Author: dr 
 * @Date: 2022-11-01 20:02:02 
 * @Last Modified by: dr
 * @Last Modified time: 2022-12-10 00:20:39
 */
// app/service/user.js
const BaseService = require('./Meta');
// const shortid=require("shortid");
// class Meta {
//     // id;
//     // date;//时间
//     // listMeta;//元数据集
//     __contructor(dateTime,id){
//         // super(iterable);
//         // this.listMeta=listData;
//         this.set("id",id || shortid());
//         this.set("date",dateTime || new Date());
//     }
// }
const _ = require('lodash');

class UserService extends BaseService {
    // 相关查询模板
    constListPopulate=[
        {
            path: 'list',
            select: 'name value _id list parent dateTime strDate strTime strDateTime',
            populate:[
                {
                    path:"list parent",
                    select: 'name value _id list parent',
                },
            ]
        },
        {
            path: 'parent',
            select: 'name value _id list parent'
        },
    ]
    get model(){
        // if(!this._model)this._model=this.ctx.model[__filename.slice(__dirname.length + 1, -3)];
        // return this._model;
        return this.ctx.model.Meta;
    }
    // 通过data验证parent,并返回具体的parent(Template)信息
    async checkParent(data){
        // event必须有parent，定位到template
        if(_.isEmpty(data.parent)){
            throw new Error('[controller.event.set]没有找到模板data.parent='+data.parent);
        }
        // 确定parent有效，并读取对应模板信息
        let idParent=data.parent._id || data.parent;
        let resParent=await this.getById(idParent);
        if(_.isEmpty(resParent)){
            throw new Error('[controller.event.set]没有找到模板data.parent='+data.parent+",resParent="+JSON.stringify(resParent));
        }
        return resParent;
    }
    // async createEventFromTemplate(inParent){
    //     // 创建新的空白列表
    //     let {listMetaFromTemplate,listIdsFromTemplate}=await this.createListLogFromTemplate(resParent);
    //     if(_.isEmpty(listIdsFromTemplate)){
    //         throw new Error('[controller.event.set]从模板.list创建失败listIdsFromTemplate='+JSON.stringify(listIdsFromTemplate));
    //     }
    //     // 初始化空白event
    //     return dataToSet={
    //         name:inParent.name,
    //         // value:
    //         parent:inParent._id,
    //         list:listIdsFromTemplate,
    //     }
    // }
    
    // list来源3个来源：Template.create < event < payload.list
    async _normalizeList(parent,_id, payload){

        // 从Template获得默认logs,
        let listDefaultFromTemplate=[];
        if(!_.isEmpty(parent.list) && Array.isArray(parent.list)){
            listDefaultFromTemplate=parent.list.map(t=>{
                return {
                    // _id:shortid.generate,
                    name:t.name,
                    // value:
                    parent:t._id,
                    list:t.list.toObject(),
                }
            })
        }

        // event数据库中的list
        let listFromDB=[];
        let idMetaOwner=_id || payload._id || false;
        // 已有event，读取
        if(!_.isEmpty(idMetaOwner)){
            try{
                let event=await this.getById(idMetaOwner);
                listFromDB=event.list || []
            }catch(e){
                throw e;
            }
        }

        // 处理payload.list
        let listFromPayload=[]
        // 判断payload.list可能携带数据
        if(!_.isEmpty(payload) && !_.isEmpty(payload.list) && Array.isArray(payload.list)){
            // let listMeta=payload.list.filter(meta=>{
            //     return typeof(meta) == "object" && !_.isEmpty(meta)
            // })
            listFromPayload=payload.list.map(meta=>{
                let obj={};
                if(typeof(meta) == "string")obj._id=meta;
                if(typeof(meta) == "object" && !_.isEmpty(meta))obj=Object.assign({},meta);
                return obj;
            })
        }


        // 合成listLogs
        let cntMaxElement=Math.max(listDefaultFromTemplate.length,listFromDB.length,listFromPayload.length)
        let listLogsToSet=[];
        for (let i=0 ; i < cntMaxElement ; i++){
            listLogsToSet[i]=Object.assign(
                {},
                listDefaultFromTemplate[i] || {},
                listFromDB[i] || {},
                listFromPayload[i] || {},
            )
        }
        // 输出结果
        let listLogsInDB=[]
        for (const log of listLogsToSet) {
            let res=await this.service.log.set(false,log,{},{});
            listLogsInDB.push(res);
        }
        return listLogsInDB;
        // let listIdsReady=this._getListIds(listReady);
        // return {listIdsReady,listLogsInDB};
    }
    async set(_id, payload , query = {},inOption={}){
        try{
            let idMetaOwner=_id || payload._id || false;

            // event必须有parent，定位到template
            let parent={};
            try{
                parent=await this.checkParent(payload);
            }catch(e){
                debugger;
                throw e;
            }
            let listReady=await this._normalizeList(parent,idMetaOwner, payload);
            
            let dataToSet={}
            // // 新建：从template创建空白list
            // if(_.isEmpty(idMetaOwner)){
            //     // 初始化空白event
            //     dataToSet=Object.assign({},{
            //         name:parent.name,
            //         // value:
            //         parent:parent._id,
            //         list:listIdsReady,
            //     },payload || {},{
            //         list:listIdsReady,
            //     })
            //     // dataToSet=await this.createEventFromTemplate(parent);
            //     // // 新建||更新event
            //     // let resCreate=await this.set(false,dataToSet,{},{});
            //     // if(_.isEmpty(resCreate) || _.isEmpty(resCreate._id)){
            //     //     throw new Error('[controller.event.set]从模板.list创建失败listIdsFromTemplate='+JSON.stringify(listIdsFromTemplate));
            //     // }
            // }else{
                
            // }

            // map array to promises
            // const promises = array.map(delayedLog);
            // wait until all promises are resolved
            // await Promise.all(listPromiseSetListMeta);
            // 合并数据
            // dataToSet=Object.assign({},dataToSet,payload);
            dataToSet=Object.assign({},{
                name:parent.name,
                // value:
                parent:parent._id,
                list:listReady,
            },payload || {},{
                list:listReady,
            })

            // normalize list
            // dataToSet.list=this._getListIds(dataToSet.list);
            // 新建||更新event
            // let resSet=await SERVICE.set(false,dataToSet,{},{});
            let res=await super.set(_id, dataToSet , {},{})
            return res;
        }catch(e){
            debugger;
            throw e;
        }
        
    }
}

module.exports = UserService;