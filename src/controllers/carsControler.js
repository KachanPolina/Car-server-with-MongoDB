const createError = require('http-errors');

const { Car } = require('../models');

class CarControler {
  async getAllCars(req, res, next) {
    try {
      const { limit, offset } = req.pagination;
      const cars = await Car.find(
        {},
        {
          brand: 1,
          model: 1,
          year: 1,
          color: 1,
          _id: 0,
        },
      )
        .limit(limit)
        .skip(offset);
      if (cars) {
        console.log(`Cars are: ${JSON.stringify(cars, null, 2)}`);
        res.status(200).json(cars);
      } else {
        console.log(`Any cars have not been found`);
        next(createError(404, `Any cars have not been found`));
      }
    } catch (error) {
      console.log(error.message);
      next(error);
    }
  }
}

module.exports = new CarControler();
