const {Router} = require('express');
const carsRouter = require('./carsRouter')

const router = new Router();

router.use('/cars', carsRouter)

module.exports = router;