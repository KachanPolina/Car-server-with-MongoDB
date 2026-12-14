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

  async getCarById(req, res, next) {
    try {
      const { id } = req.params;
      const car = await Car.findById(id, 'brand model year color -_id');
      if (car) {
        console.log(`Car is: ${JSON.stringify(car, null, 2)}`);
        res.status(200).json(car);
      } else {
        console.log(`Car has not been found`);
        next(createError(404, `Car has not been found`));
      }
    } catch (error) {
      console.log(error.message);
      next(error);
    }
  }

  async getCarByColor(req, res, next) {
    try {
      const { color } = req.params;
      const cars = await Car.find(
        { color: color },
        'brand model year color -_id',
      );
      if (cars) {
        console.log(`Cars are: ${JSON.stringify(cars, null, 2)}`);
        res.status(200).json(cars);
      } else {
        console.log(`Cars has not been found`);
        next(createError(404, `Cars has not been found`));
      }
    } catch (error) {
      console.log(error.message);
      next(error);
    }
  }

  async getCarByBrand(req, res, next) {
    try {
      const { brand } = req.params;
      const cars = await Car.find(
        { brand: brand },
        'brand model year color -_id',
      );
      if (cars) {
        console.log(`Cars are: ${JSON.stringify(cars, null, 2)}`);
        res.status(200).json(cars);
      } else {
        console.log(`Cars has not been found`);
        next(createError(404, `Cars has not been found`));
      }
    } catch (error) {
      console.log(error.message);
      next(error);
    }
  }

  async addCar(req, res, next) {
    const body = req.body;
    try {
      const createdCar = new Car(body);
      const savedCar = await createdCar.save();
      if (savedCar) {
        console.log('Save successfuly');
        res.status(200).json(savedCar);
      } else {
        console.log(`Cannot create car`);
        next(createError(404, `Cannot create car`));
      }
    } catch (error) {
      console.log(error.message);
      next(error);
    }
  }

  async updateCar(req, res, next) {
    const body = req.body;
    const { id } = req.params;
    try {
      const updatedCar = await Car.findByIdAndUpdate(
        id,
        { $set: body },
        { returnDocument: 'after', runValidators: true },
      );
      if (updatedCar) {
        console.log('Change successfuly');
        res.status(200).json(updatedCar);
      } else {
        console.log(`Cannot change car`);
        next(createError(404, `Cannot change car`));
      }
    } catch (error) {
      console.log(error.message);
      next(error);
    }
  }

  async deleteCar(req, res, next) {
    const { id } = req.params;
    try {
      const deletedCar = await Car.findByIdAndUpdate(id);
      if (deletedCar) {
        console.log('Deleted successfully');
        res.status(200).json(deletedCar);
      } else {
        console.log('Car not found');
        next(createError(404, 'Car not found'));
      }
    } catch (error) {
      console.log(error.message);
      next(error);
    }
  }

  async changeImage(req, res, next) {
    try {
      const {
        file: { filename },
        params: { id },
      } = req;

      const updatedCar = await Car.findByIdAndUpdate(
        id,
        { logo: filename },
        {
          returnDocument: 'after',
          runValidators: true,
        },
      );

      if (updatedCar) {
        console.log(`Result is: ${JSON.stringify(updatedCar, null, 2)}`);
        res.status(200).json(updatedCar);
      } else {
        console.log('Car not found');
        next(createError(404, 'Car not found'));
      }
    } catch (error) {
      console.log('Error is ', error.message);
      next(error);
    }
  }

  async getCarWithTypes(req, res, next) {
    try {
      const cars = await Car.aggregate([
        {
          $lookup: {
            from: 'types',
            localField: 'type_id',
            foreignField: '_id',
            as: 'carType',
          },
        },
      ]);
      if (cars) {
        console.log(`Result is: ${JSON.stringify(cars, null, 2)}`);
        res.status(200).json(cars);
      } else {
        console.log('Some problems');
        next(createError(404, 'Some problems'));
      }
    } catch (error) {
      console.log('Error is ', error.message);
      next(error);
    }
  }
}

module.exports = new CarControler();
