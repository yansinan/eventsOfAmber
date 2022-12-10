/*
 * @Author: dr 
 * @Date: 2022-11-01 21:32:27 
 * @Last Modified by: dr
 * @Last Modified time: 2022-12-10 00:15:08
 */
module.exports = app => {
    const mongoose = app.mongoose;
    const Schema = mongoose.Schema;
    const shortid = require('shortid');
    var moment = require('moment')

    const schema = new Schema({
        dateTime: { 
            type: Date ,
            // 'default': new Date() 
        },
        // tags:[{
        //     type: String,
        //     ref: 'Tag'
        // }],
    });

    // 添加索引
    schema.index({
        dateTime:1,
        // uAuthor: 1
    }); // 添加索引

    // 年份信息
    schema.virtual('strDate').get(function () {
        return !this.dateTime?"":moment(this.dateTime).format("YYYY-MM-DD");
    });
    schema.virtual('strTime').get(function () {
        return !this.dateTime?"":moment(this.dateTime).format("HH:mm");
    });
    schema.virtual('strDateTime').get(function () {
        return !this.dateTime?"":moment(this.dateTime).format("YYYY-MM-DD HH:mm");
    });


    // 继承自Meta
    app.model=app.model || {};
    let Meta=app.model.modelMeta || require("./Meta")(app);//
    // app.model.Event=Meta.discriminator("Event", schema);

    return Meta.discriminator("Log", schema);
  }