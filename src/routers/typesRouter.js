const { Router } = require('express');
const typeControler = require('../controllers/typesControler');
const {
  paginate: { paginate },
  validate: { validateType },
} = require('../middlewares');

const typesRouter = new Router();

typesRouter
  .route('/')
  .get(paginate, typeControler.getAllTypes)
  .post(validateType, typeControler.addType);


typesRouter
  .route('/:id')
  .patch(typeControler.updateType)
  .delete(typeControler.deleteType)

module.exports = typesRouter;
