const mongoose = require('mongoose');
const {MODEL_VALIDATION_SHEMA} = require('../utils/validationSchema')

const { Schema } = mongoose;

const carSchema = new Schema(
  {
    brand: {
      type: String,
      required: true,
    },
    model: {
      type: String,
      required: true,
      validate: {
        validator: (value) => MODEL_VALIDATION_SHEMA.isValidSync(value)
      }
    },
    year: {
      type: Number,
    },
    color: {
      type: String,
    },
    engine_type: {
      type: String,
      enum: ['petrol', 'diesel', 'electric', 'hybrid', 'gas'],
    },
    bodywork_type: {
      type: String,
    },
    gear_type: {
      type: String,
      enum: ['manual', 'automatic', 'robot', 'variator'],
    },
    new: {
      type: Boolean,
      default: true,
    },
    image: {
      type: String,
    },
    type_id: {
      type: Schema.Types.ObjectId,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);
const Car = mongoose.model('Car', carSchema);

module.exports = Car;
