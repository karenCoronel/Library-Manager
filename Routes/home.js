
const express = require('express');
const router = express.Router();
const homeController = require('../controllers/home_controller');

// Página principal
router.get('/', homeController.getHome);

module.exports = router;
