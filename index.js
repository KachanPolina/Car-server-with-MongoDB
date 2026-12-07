const http = require('http');
require('dotenv').config();
const mongoose = require('mongoose');
// --------------------------------
const app = require('./src/app');
const dbMongo = require('./src/models');
const { carsData, typesData } = require('./src/constants');

const server = http.createServer(app);
const { Car, Type } = dbMongo;
const PORT = process.env.PORT || 5000;


const createTypes = async () => {
  try {
    await Type.create(typesData);
    console.log('Types has been added!');
  } catch (error) {
    console.log('Cant added data to DB: ', error.message);
  }
};

// createTypes()

const createCars = async () => {
  try {
    await Car.create(carsData);
    console.log('Cars has been added!');
  } catch (error) {
    console.log('Cant added data to DB: ', error.message);
  }
};

// createCars()

server.listen(PORT, () =>
  console.log(`Server has been started on port ${PORT}`),
);
