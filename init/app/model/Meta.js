/*
 * @Author: dr 
 * @Date: 2022-11-01 21:32:27 
 * @Last Modified by: dr
 * @Last Modified time: 2022-11-02 05:35:31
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
        dateTime: { type: Date ,'default': new Date() },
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
        dateTime:1,
        // uAuthor: 1
    }); // 添加索引

    // 年份信息
    schema.virtual('strDate').get(function () {
        return moment(this.dateTime).format("YYYY-MM-DD");
    });
    schema.virtual('strTime').get(function () {
        return moment(this.dateTime).format("HH:mm");
    });
    return mongoose.model('Meta', schema);
  }