const mongoose = require('mongoose');

const maestroSchema = new mongoose.Schema(
    {
        nomina:{
            type: Number,
            required: [true, "La nomina es obligatorio"],
            min: [0, "La nomina no puede ser negativa"],
            default: 0,
            validate: {
                validator: Number.isInteger,
                message: "La nomina debe ser un número entero"
            }
        },

        nombre:{
            type: String,
            required: [true, "El nombre es obligatorio"],
            trim: true,
            minlength: [3, "El nombre debe tener al menos 3 caracteres"],
            maxlength: [100, "El nombre no puede superar 100 caracteres"]
        },

        apellido:{
            type: String,
            required: [true, "El apellido es obligatorio"],
            trim: true,
            minlength: [3, "El apellido debe tener al menos 3 caracteres"],
            maxlength: [100, "El apellido no puede superar 100 caracteres"]
        },

        division:{
            type: String,
            required: [true, "La división es obligatoria"],
            trim: true,
            minlength: [3, "La división debe tener al menos 3 caracteres"],
            maxlength: [100, "La división no puede superar 100 caracteres"]
        },

        correo:{
            type: String,
            required: [true, 'El correo es obligatorio'],
            trim: true,
            validate:{
                validator: function(value){
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    return emailRegex.test(value);
                },
                message: 'Por favor, ingrese un correo electrónico válido'
            }
        },

        password: {
            type: String,
            required: [true, 'La contraseña es obligatoria'],
            trim: true,
            minlength: [8, 'La contraseña debe tener al menos 8 caracteres'],
        },

        estado:{
            type: String,
            required: [true, 'El estado es obligatorio'],
            trim: true
        },

        turno: {
            type: String,
            required: [true, 'El turno es obligatorio'],
            trim: true
        }

    }
);

module.exports = mongoose.model(
    "Maestro",
    maestroSchema,
    "maestros"
);