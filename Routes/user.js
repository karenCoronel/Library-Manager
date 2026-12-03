const express = require('express');
const router = express.Router();

// Ruta GET para la página de usuario
router.get('/', (request, response) => {
    response.render('users/home_user', {titulo: 'Hola usuario'}); // Cambié .send() por .render()
});

// Métodos POST, PUT, DELETE para usuarios
router.post('/', (req, res) => {
    res.send('Método POST users');
});

router.put('/', (req, res) => {
    res.send('Método PUT users');
});

router.delete('/', (req, res) => {
    res.send('Método DELETE users');
});

module.exports = router;
