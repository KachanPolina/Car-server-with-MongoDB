const { Router } = require('express');
const carControler = require('../controllers/carsControler');
const {
  paginate: { paginate },
  validate: { validateCar },
} = require('../middlewares');

const carsRouter = new Router();

carsRouter
  .route('/')
  .get(carControler.getCarByColor)
  .get(paginate, carControler.getAllCars)
  .post(validateCar, carControler.addCar);

carsRouter.route('/brand/:brand').get(carControler.getCarByBrand);

carsRouter
  .route('/:id')
  .get(carControler.getCarById)
  .patch(carControler.updateCar)
  .delete(carControler.deleteCar)

module.exports = carsRouter;
