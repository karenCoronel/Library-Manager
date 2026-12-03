
const express = require('express');
const router = express.Router();

const homeController = require('../controllers/home_controller');
const homeService = require('../services/home_services');
const Libro = require('../models/libros');

// Validar y preparar los datos del formulario
function validarLibro(body) {
    const titulo = String(body.titulo || '').trim();
    const autor = String(body.autor || '').trim();
    const anio = Number(body.anio_publicacion);
    const genero = String(body.genero || '').trim();

    if (
        !titulo ||
        !autor ||
        !Number.isInteger(anio) ||
        anio <= 0 ||
        titulo.length > 255 ||
        autor.length > 255 ||
        genero.length > 100
    ) {
        return null;
    }

    return {
        titulo,
        autor,
        anio_publicacion: anio,
        genero: genero || null
    };
}

// Mostrar la lista de libros
router.get('/', homeController.getHome);

// Mostrar formulario para agregar un libro
router.get('/nuevo', (req, res) => {
    res.render('layouts/formularioLibros', {
        title: 'Agregar Libro',
        accion: 'Agregar',
        libro: {
            titulo: '',
            autor: '',
            anio_publicacion: '',
            genero: ''
        },
        layout: false
    });
});

// Guardar un nuevo libro
router.post('/', async (req, res) => {
    const datos = validarLibro(req.body);

    if (!datos) {
        return res.status(400).send('Datos del libro no válidos');
    }

    try {
        await homeService.addItem(datos);
        res.redirect('/libros');
    } catch (error) {
        console.error(error);
        res.status(500).send('Error al agregar el libro');
    }
});

// Mostrar formulario para editar un libro
router.get('/editar/:id', async (req, res) => {
    try {
        const libro = await Libro.findByPk(req.params.id);

        if (!libro) {
            return res.status(404).send('Libro no encontrado');
        }

        res.render('layouts/formularioLibros', {
            title: 'Editar Libro',
            accion: 'Editar',
            libro,
            layout: false
        });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error al consultar el libro');
    }
});

// Actualizar un libro
router.post('/editar/:id', async (req, res) => {
    const datos = validarLibro(req.body);

    if (!datos) {
        return res.status(400).send('Datos del libro no válidos');
    }

    try {
        const libro = await homeService.updateItem(
            req.params.id,
            datos
        );

        if (!libro) {
            return res.status(404).send('Libro no encontrado');
        }

        res.redirect('/libros');
    } catch (error) {
        console.error(error);
        res.status(500).send('Error al actualizar el libro');
    }
});

// Eliminar un libro
router.post('/eliminar/:id', async (req, res) => {
    try {
        const eliminado = await homeService.deleteItem(
            req.params.id
        );

        if (!eliminado) {
            return res.status(404).send('Libro no encontrado');
        }

        res.redirect('/libros');
    } catch (error) {
        console.error(error);
        res.status(500).send('Error al eliminar el libro');
    }
});

module.exports = router;
