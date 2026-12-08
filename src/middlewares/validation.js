const { CAR_SCHEMA } = require('../utils/validationSchema');
const { TYPE_SCHEMA } = require('../utils/validationSchema');

module.exports.validateCar = async (req, res, next) => {
  const body = req.body;
  try {
    const validatedCar = await CAR_SCHEMA.validate(body, {
      abortEarly: true,
    });
    req.body = validatedCar;
    next();
  } catch (error) {
    next(error);
  }
};

module.exports.validateType = async (req, res, next) => {
  const body = req.body;
  try {
    const validatedType = await TYPE_SCHEMA.validate(body, {
      abortEarly: true,
    });
    req.body = validatedType;
    next();
  } catch (error) {
    next(error);
  }
};
