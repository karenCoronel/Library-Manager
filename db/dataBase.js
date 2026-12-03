
const { Sequelize } = require('sequelize');
const path = require('path');
const fs = require('fs');

// Cargar variables de entorno
require('dotenv').config({
    path: path.join(__dirname, '..', '.env')
});

// Leer la clave pública del servidor MySQL
const serverPublicKey = fs.readFileSync(
    path.join(__dirname, '..', 'mysql-server-public.pem'),
    'utf8'
);

// Configurar la conexión con MySQL
const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        dialect: 'mysql',
        logging: false,
        dialectOptions: {
            serverPublicKey: serverPublicKey
        }
    }
);

module.exports = sequelize;
