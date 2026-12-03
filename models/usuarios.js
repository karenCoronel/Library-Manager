const {DataTypes, Model} = require('sequelize');
const sequelize = require('../db/dataBase')

class User extends Model {};


User.init( 
    {
        id:{
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        nombre:{
            type: DataTypes.STRING,
        },
        apellidos: DataTypes.STRING,
        email: DataTypes.STRING,
        edad: DataTypes.INTEGER,
        peso: DataTypes.INTEGER
    }
    , 
    {sequelize, modelName:'User', tableName:'Usuarios', timestamps: false });
console.log(User = sequelize.module);
    module.exports  = User
