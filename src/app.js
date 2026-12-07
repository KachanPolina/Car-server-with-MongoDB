const express = require('express');
const cors = require('cors');
// ----------------------------------
const router = require('./routers');
const {
  errorHandler: { validationErrorHandler, errorHandler },
} = require('./middlewares');
const app = express();

app.use(cors());
app.use(express.json());
app.use('/api', router);
app.use(errorHandler)

module.exports = app;
