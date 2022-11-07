/*
 * @Author: dr 
 * @Date: 2022-11-01 20:02:02 
 * @Last Modified by: dr
 * @Last Modified time: 2022-11-07 08:08:16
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


    async count(params = {}) {
        return _count(this.model, params);
    }
    // 添加
    async add(data) {
        // 标准化数据为meta
        // delete data._id;//删除newFeeling
        const objMeta={
            // dateTime:data.dateTime,
            // name字段？
            name:data.name || this.strModel || data._id,
            value:data.value,
            parent:data.parent,
            list:data.list,
        }
        
        const payload=objMeta || {name:"ipad情绪"};
        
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
    

    async update(_id, payload) {
        let isAtomic=false;
        // 检查是否有原子操作;
        for(let k in payload){
            // $命令都添加
            if(k.indexOf("$")==0) isAtomic=true;
        }
        return isAtomic?this.updateAllowAtomic(_id, payload):_update(this.ctx, this.model, _id, payload);
    }
    async updateAllowAtomic(_id, payload, query = {}) {
        if (_id) {
            query = _.assign({}, query, {
                _id: _id
            });
        } else {
            if (_.isEmpty(query)) {
                throw new Error('validate_error_params');
            }
        }    
        return await this.model.findOneAndUpdate(query, payload);
    }
    // 列表
    async get({
        query = {},
        populate = [],
        files = null
    } = {}) {
        return _item(this.ctx, this.model, {
            files: files,
            query: query,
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
    // 某类成员
    async listChildrenOf(strSearch=""){
        const listTop=await this.listTop();
        let metaTop=listTop.find(v=>(v.value==strSearch || v._id==strSearch || v.name==strSearch));
        let resList = await this.list({},{
          query: {parent:metaTop._id},
          searchKeys: ['name', '_id', 'value',"parent"],
          populate:this.constListPopulate,
        });
        return resList.docs
    }
}

module.exports = UserService;