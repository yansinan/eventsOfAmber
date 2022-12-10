/*
 * @Author: dr 
 * @Date: 2022-11-01 20:02:02 
 * @Last Modified by: dr
 * @Last Modified time: 2022-12-10 01:00:10
 */
// app/service/user.js
const Service = require('egg').Service;
const shortid=require("shortid");
const _ = require('lodash')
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
// general是一个公共库，可用可不用
const {
    _list,
    _item,
    _count,
    _create,
    _update,
    _removes,
    _safeDelete,
    _updateMany,
    _inc,
} = require('./general');

class UserService extends Service {
    // 相关查询模板
    constListPopulate=[
        {
            path: 'list parent',
            select: 'name value _id list parent',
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
    get strModel(){
        return __filename.slice(__dirname.length + 1, -3);
    }
    get model(){
        if(!this._model)this._model=this.ctx.model[this.strModel];
        return this._model;
    }
    // 列表
    async list(payload, {
        sort = {
            date: -1
        },
        query = {},
        searchKeys = [],
        populate = [],
        files = null
    } = {}) {
        //let {
        //    current,
        //    pageSize,
        //    searchkey,
        //    isPaging,
        //    skip,
        //    lean
        //} = payload;    
        // pageSize==0,说明要读全部；pageSize未定义，默认改取30
        // if(payload.pageSize!=0)payload.pageSize = Number(payload.pageSize) || 30;
        // isPaging = isPaging == '0' ? false : true;

        let listdata = _list(this.model, payload, {
            files: files,
            query: query,
            searchKeys: searchKeys,
            populate: !_.isEmpty(populate) ? populate : this.constListPopulate,
            sort: sort
        });

        return listdata;

    }


    async count(query = {}) {
        await this.model.countDocuments(query);
        // return _count(this.model, query);
    }
    // general里_removes特性：
    // ctx用来通知logger,ctx.__()报错
    // 进行ids验证，重要操作记录
    async removes(ctx, values, key = '_id') {
        // let resTmp=await this.model.deleteMany({
        //     _id: {
        //         $eq: null,
        //     }
        // })
        return _removes(ctx, this.model, values, key);
    }
    async create(payload) {
        return await this.model.create(payload);
        // return _create(this.model, payload);
    }
    // // 添加
    // async add(data) {
    //     // 标准化数据为meta
    //     // delete data._id;//删除newFeeling
    //     const objMeta={
    //         // dateTime:data.dateTime,
    //         // name字段？
    //         name:data.name || this.strModel || data._id,
    //         value:data.value,
    //         parent:data.parent,
    //         list:data.list,
    //     }
        
    //     const payload=objMeta || {name:"ipad情绪"};
        
    //     let infoStr = 'params: ' + JSON.stringify(payload) + ',';
    //     this.ctx.logger.info(infoStr);

    //     return _create(this.model, payload);
    // }
    // async update(_id, payload,inOption={}) {
    //     let isAtomic=false;
    //     // 检查是否有原子操作;
    //     for(let k in payload){
    //         // $命令都添加
    //         if(k.indexOf("$")==0) isAtomic=true;
    //     }
    //     let option=this._getOptionUpdate(inOption);
    //     return isAtomic?this.updateAllowAtomic(_id, payload,{},option):_update(this.ctx, this.model, _id, payload,{},option);
    // }
    // async updateAllowAtomic(_id, payload, query = {},inOption={}) {
    //     try{
    //         query=this._getQuery(_id,payload, query);
    //     }catch(e){
    //         debugger;
    //         throw e;
    //     }
    //     let option=this._getOptionUpdate(inOption);
    //     return await this.model.findOneAndUpdate(query, payload,option);
    // }    

    // 创建||更新
    _getQuery(_id,payload, query = {}){
        if (_id) {
            query = _.assign({}, query, {
                _id: _id || payload._id,
            });
        } else if (_.isEmpty(query)) {
            // throw new Error('validate_error_params');
            query={_id:null};//$eq:{_id:undefined}
        }
        return query;
    }
    _getOptionUpdate(inOption){
        return Object.assign({},{
            returnDocument:"after",//'before' and 'after'. By default, it will return the document before the update was applied
            new:true,//return the modified document rather than the original
            upsert:true,//no documents found, insert a new document
            setDefaultsOnInsert:true,//If setDefaultsOnInsert and upsert are true, mongoose will apply the defaults specified in the model's schema if a new document is created
        },inOption);
    }
    _getAtomicData(payload){
        let isAtomic=false;
        // 检查是否有原子操作;
        for(let k in payload){
            // $命令都添加
            if(k.indexOf("$")==0) isAtomic=true;
        }
        let data={};
        isAtomic ? data=payload : data = {
            $set: payload
        }
        return data;
    }
    _getListIds(inList){
        let listIds=[];
        // 已有的Event,标准化data.list
        if(!_.isEmpty(inList) && Array.isArray(inList)){
            // 组装新list
            listIds=inList.filter(v=>{
                return v._id || (typeof(v) =="string" ? v : false);
            }).map(v=>(v._id || v));
        }else if(typeof(inList) == "string"){
            listIds=inList.split(",");
        }else if(_.isEmpty(inList)){
            listIds=[];
        } else {
            debugger;
        }
        listIds=listIds.filter(id=>(shortid.isValid(id)))
        return listIds;
    }
    // 更新或新建
    async update(_id, payload) {
        return await this.set(_id,payload);
    }
    async set(_id, payload , query = {},inOption={}){
        try{
            // 返回新文档，没有满足query则创建
            query=this._getQuery(_id,payload, query);
        }catch(e){
            debugger;
            throw e;
        }
        // 检查payload不能为空
        if(_.isEmpty(payload)){
            debugger;
            throw new Error('[service.meta.set]isEmpty(payload).');
        }
        // 格式化list为listIds
        payload.list=this._getListIds(payload.list);
        let res={};
        // 新建，使用create：findOneAndUpdate在新建 子model 时没有返回_id
        if(_.isEmpty(query) || !query._id){
            res=await this.model.create(payload);
        }else{
            // 检查是否有原子操作;
            let data=this._getAtomicData(payload);
            
            let option=this._getOptionUpdate(inOption);
            
            res=await this.model.findOneAndUpdate(query, data , option);
        }
        console.warn(`[service.meta.set]`,res,payload);
        return res;
    }
    // 20221210 只用findOneAndUpdate版本，失败了，_id总是有问题
    // async set(_id,payload, query = {},inOption={}){
    //     try{
    //         // 返回新文档，没有满足query则创建
    //         query=this._getQuery(_id,payload, query);
    //     }catch(e){
    //         debugger;
    //         throw e;
    //     }
    //     // 检查payload不能为空
    //     if(_.isEmpty(payload)){
    //         debugger;
    //         throw new Error('[service.meta.set]isEmpty(payload).');
    //     }
    //     // 格式化list为listIds
    //     payload.list=this._getListIds(payload.list);
    //     // 检查是否有原子操作;
    //     let data=this._getAtomicData(payload);
        
    //     let option=this._getOptionUpdate(inOption);
        
    //     let res=await this.model.findOneAndUpdate(query, data , option);
    //     return res;
    // }


    // 列表
    async get({
        query = {},
        populate = [],
        files = null
    } = {}) {
        if (query._id && !shortid.isValid(query._id)) {
            debugger;
            throw new Error(this.ctx.__('validate_error_params'));
        }
    
        return await this.model.findOne(query, files).populate(!_.isEmpty(populate) ? populate : this.constListPopulate).exec();
        // return _item(this.ctx, this.model, {
        //     files: files,
        //     query: query,
        //     populate: !_.isEmpty(populate) ? populate : this.constListPopulate,
        // })
    }
    // id检索
    async getById(inId,{
        populate = [],
        files = null
    } = {}){
        const { ctx } = this;
        let idMetaOwner=inId || ctx.params.id || ctx.query.id;
        if(_.isEmpty(idMetaOwner)){
            throw new Error('[service.meta.getById]没有id.');
        }
        return this.get({
            files: files,
            query: {_id:idMetaOwner},
            populate: !_.isEmpty(populate) ? populate : this.constListPopulate,
        })
    }
    // 顶级分类
    async listTop(){
        this.app.global=this.app.global || {};
        if(!this.app.global.listTypes){
            let resTop = await this.list({},{
                query: {parent:""},
                searchKeys: ['name', '_id', 'value',"parent"],
            });
            this.app.global.listTypes=resTop.docs;
        }
        return this.app.global.listTypes;
    }
    // 某类成员,按名称，id搜索
    async listChildrenOf(strSearch=""){
        const listTop=await this.listTop();
        let metaTop=listTop.find(v=>(v.value==strSearch || v._id==strSearch || v.name==strSearch));
        let idParent= strSearch;
        if(metaTop){
            idParent=( metaTop && metaTop._id );
        }else{
            this.logger.debug("[service.Meta]listChildrenOf("+strSearch+")非Top，尝试按parent搜索")
            let resParent = await this.get({
                query: {
                    $or:[
                        {_id:strSearch},
                        {name:strSearch},
                    ]
                },
                searchKeys: ['name', '_id', 'value',"parent"],
            });
            if(_.isEmpty(resParent)){
                debugger;
                
            }
            idParent=resParent._id;
        }

        let resList = await this.list({},{
          query: {parent:idParent},
          searchKeys: ['name', '_id', 'value',"parent"],
          populate:this.constListPopulate,
        });
        return resList.docs
    }
}

module.exports = UserService;