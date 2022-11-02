/*
 * @Author: dr 
 * @Date: 2022-11-01 21:32:27 
 * @Last Modified by: dr
 * @Last Modified time: 2022-11-01 21:48:39
 */
module.exports = app => {
    const mongoose = app.mongoose;
    const Schema = mongoose.Schema;
    const shortid = require('shortid');
    var moment = require('moment')

    // 模型参数
    let optionsSchema={
        discriminatorKey:"meta",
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
        date: { type: Date ,'default': new Date() },
        name:{
            type: String,
        },
        listMetas:[{
            type: String,
            ref: 'Meta'
        }],
    },optionsSchema);

    // 添加索引
    schema.index({
        date:1,
        // uAuthor: 1
    }); // 添加索引

    // 年份信息
    schema.virtual('dateFull').get(function () {
        return moment(this.date).format("YYYY-MM-DD");
    });

    return mongoose.model('Meta', schema);
  }