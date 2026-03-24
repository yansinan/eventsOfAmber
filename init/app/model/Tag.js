/*
 * @Author: dr 
 * @Date: 2022-11-01 21:32:27 
 * @Last Modified by: dr
 * @Last Modified time: 2022-11-03 03:39:24
 */
module.exports = app => {
    const mongoose = app.mongoose;
    const Schema = mongoose.Schema;
    const shortid = require('shortid');
    var moment = require('moment')

    const schema = new Schema({
        type: { type: String ,'default': "tag" },
    });

    // 添加索引
    schema.index({
        type:1,
    }); // 添加索引

    // 继承自Doc
    app.model=app.model || {};
    let Meta=app.model.modelMeta || require("./Meta")(app);//
    return Meta.discriminator("Tag", schema);
  }