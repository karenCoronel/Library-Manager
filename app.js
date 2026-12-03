const express = require('express');
const routes = require('./Routes');
const morgan = require('morgan');
const path = require('path');
const express_layout = require('express-ejs-layouts');
const sequelize = require('./db/dataBase');
const app = express();

//Configuraciones
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('layout', 'layouts/layout.ejs');

//!Middleware

/* Middlewares */

// Registro de solicitudes HTTP
app.use(morgan('dev'));

// Recibir datos de formularios HTML
app.use(express.urlencoded({ extended: true }));

// Recibir datos en formato JSON
app.use(express.json());

// Archivos estáticos: CSS, imágenes y JavaScript
app.use(express.static(path.join(__dirname, 'static')));

// Plantillas y layouts EJS
app.use(express_layout);

// Rutas de la aplicación
app.use('/', routes);

//Conexión con la base de datos
sequelize.authenticate()
    .then(() => console.log('Conexión exitosa a la base de datos'))
    .catch(error => console.log('Error al conectar a la base de datos:', error.message));

//Sincronización de Sequelize
sequelize.sync()
    .then(() => console.log('Sincronización de la base de datos exitosa'))
    .catch(error => console.log('Error al sincronizar la base de datos:', error.message));

//Servidor
app.listen(3000, () => {
    console.log('Servidor: http://localhost:3000');
});
