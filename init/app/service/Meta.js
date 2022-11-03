/*
 * @Author: dr 
 * @Date: 2022-11-01 20:02:02 
 * @Last Modified by: dr
 * @Last Modified time: 2022-11-02 05:41:44
 */
// app/service/user.js
const Service = require('egg').Service;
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
const _ = require('lodash')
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
            path: 'listMetas',
            select: 'date _id listMetas'
        },
    ]
    get model(){
        if(!this._model)this._model=this.ctx.model[__filename.slice(__dirname.length + 1, -3)];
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


    async count(params = {}) {
        return _count(this.model, params);
    }
    // 添加
    async add(data) {
        const payload=data || {name:"ipad情绪"};
        
        let infoStr = 'params: ' + JSON.stringify(payload) + ',';
        this.ctx.logger.info(infoStr);
        
        return _create(this.model, payload);
    }
    async create(payload) {
        return _create(this.model, payload);
    }
    async removes(ctx, values, key = '_id') {
        return _removes(ctx, this.model, values, key);
    }
    

    // 列表
    async get(id) {
        // 数据库 || json
        const database={};
        // 查找id

        return meta;
    }
}

module.exports = UserService;