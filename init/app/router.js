'use strict';

/**
 * @param {Egg.Application} app - egg application
 */
module.exports = app => {
  const { router, controller } = app;
  router.get('/events', controller.page.list);
  router.get('/events/remove/:id', controller.page.remove);
  // add
  router.post('/events/add/:model', controller.page.set);
  
};
