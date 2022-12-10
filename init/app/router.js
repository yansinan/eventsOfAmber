'use strict';

/**
 * @param {Egg.Application} app - egg application
 */
module.exports = app => {
  const { router, controller } = app;
  router.get('/events', controller.page.list);
  router.get('/api/meta/remove/:id', controller.api.meta.remove);
  // add
  // router.post('/api/meta/update/:id', controller.api.meta.update);
  router.post('/api/meta/add/:model', controller.api.meta.set);
  router.post('/events/add/:model', controller.api.meta.set);

  // 事件增改
  router.post(['/api/:model/set/', '/api/:model/set/:id'], controller.api.meta.set);
  // 模板添加
  router.post('/api/:model/addlist/:id', controller.api.meta.addList);
  router.post('/api/:model/setlist/:id/:idElement', controller.api.meta.setList);
  // router.get('/api/:model/dellist/:id/:idElement', controller.api.meta.delList);

  //事件添加
  router.post('/api/event/addlist/:id', controller.api.event.addList);
  router.post('/api/event/setlist/:id/:idElement', controller.api.event.setList);
   

};
