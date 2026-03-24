/*
 * @Author: dr 
 * @Date: 2022-11-01 21:32:27 
 * @Last Modified by: dr
 * @Last Modified time: 2022-11-03 03:38:27
 */
module.exports = app => {
    return;
    const mongoose = app.mongoose;
    const Schema = mongoose.Schema;
    const shortid = require('shortid');
    var moment = require('moment')

    const schema = new Schema({
        // value:{type:Number},
    });

    // 添加索引
    schema.index({
        value:1,
        // uAuthor: 1
    }); // 添加索引


    // 继承自Doc        
    let parent=app.model.Event || require("./Event")(app);//
    return parent.discriminator("Feeling", schema);
  }