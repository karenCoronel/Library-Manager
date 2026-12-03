const express = require('express')
const homer = require('./home');
const userr = require('./user');
const books = require('./book');
const router = express.Router();

router.use('/', homer);
router.use('/users',userr)
router.use('/libros',books);


module.exports = router
