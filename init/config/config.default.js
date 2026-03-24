/* eslint valid-jsdoc: "off" */

'use strict';
const path = require('path');

/**
 * @param {Egg.EggAppInfo} appInfo app info
 */
module.exports = appInfo => {
  /**
   * built-in config
   * @type {Egg.EggAppConfig}
   **/
  const config = exports = {};

  // use for cookie sign key, should change to your own and keep security
  config.keys = appInfo.name + '_1667306574550_7128';

  // add your middleware config here
  config.middleware = [];
  //mongoose不带认证
  config.mongoose = {
    client: {
      url: 'mongodb://mongo:27017/eventsOfAmber',
      options: {
        useCreateIndex: true,
        useUnifiedTopology: true,
        keepAlive: 3000
      },
    },
  };
  // 暂时关闭csrf验证
  config.security = {
    csrf: {
      enable: false,
    },
  };
  // add your user config here
  const userConfig = {
    // myAppName: 'egg',

    // nunjucks模板引擎
    view: {
      defaultViewEngine: 'nunjucks',
      mapping: {
        '.html': 'nunjucks',
        '.nj': 'nunjucks',
      },
      root: [
        path.join(appInfo.baseDir, 'app/view'),
        path.join(appInfo.baseDir, 'app/public'),
        path.join(appInfo.baseDir, 'app/public/components'),
      ].join(','),
    },
  };

  return {
    ...config,
    ...userConfig,
  };
};
