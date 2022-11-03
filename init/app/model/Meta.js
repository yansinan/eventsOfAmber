/*
 * @Author: dr 
 * @Date: 2022-11-01 21:32:27 
 * @Last Modified by: dr
 * @Last Modified time: 2022-11-03 05:14:18
 */
module.exports = app => {
    const mongoose = app.mongoose;
    const Schema = mongoose.Schema;
    const shortid = require('shortid');
    var moment = require('moment')

    // 模型参数
    let optionsSchema={
        // discriminatorKey:"meta",
        collection: 'metas',
        toJSON:{
            getters: true,
            virtuals: true
        },
        toObject:{
            getters: true,
            virtuals: true
        },
    }

    const schema = new Schema({
        _id: {
            type: String,
            'default': shortid.generate,
        },
        name:{
            type: String,
        },
        value:{},
        list:[{
            type: String,
            ref: 'Meta'
        }],
        parent:{
            type:String,
            ref:"Meta",
        },
    },optionsSchema);
    app.model=app.model || {};
    app.model.modelMeta=app.model.modelMeta || mongoose.model('Meta', schema);
    return app.model.modelMeta;
  }