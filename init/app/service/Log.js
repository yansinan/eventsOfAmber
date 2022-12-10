/*
 * @Author: dr 
 * @Date: 2022-11-01 20:02:02 
 * @Last Modified by: dr
 * @Last Modified time: 2022-12-09 23:32:17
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
const _ = require('lodash')

class UserService extends BaseService {

    get model(){
        if(!this._model)this._model=this.ctx.model[__filename.slice(__dirname.length + 1, -3)];
        return this._model;
        // return this.ctx.model.Meta;
    }


}

module.exports = UserService;