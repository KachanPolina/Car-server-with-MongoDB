const yup = require('yup');

module.exports.PAGINATION_SCHEMA = yup.object().shape({
  limit: yup.number().min(1).max(100).required(),
  offset: yup.number().min(1).required(),
})

module.exports.CAR_SCHEMA = yup.object().shape({
  brand: yup.string().min(1).max(30).required(),
  model: yup.string().min(1).max(30).required(),
})

module.exports.TYPE_SCHEMA = yup.object().shape({
  title: yup.string().min(1).max(30).required(),
  descrription: yup.string().min(1).max(100),
})

module.exports.MODEL_VALIDATION_SHEMA = yup.string().min(2).max(50).required();

