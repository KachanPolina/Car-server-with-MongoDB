const {Router} = require('express');
const carControler = require('../controllers/carsControler')
const {paginate: {paginate}} = require('../middlewares');

const carsRouter = new Router();

carsRouter.route('/')
  .get(paginate, carControler.getAllCars)

carsRouter.route('/:id')
  .get(carControler.getCarById)

module.exports = carsRouter;