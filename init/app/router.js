'use strict';

/**
 * @param {Egg.Application} app - egg application
 */
module.exports = app => {
  const { router, controller } = app;
  router.get('/events', controller.page.list);
  router.get('/events/remove/:id', controller.api.remove);
  // add
  router.post('/update/:id', controller.api.update);
  router.post('/events/add/:model', controller.api.set);
  router.post('/add/:model', controller.api.set);

};
