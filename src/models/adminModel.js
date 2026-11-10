const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema(
    {
        nomina:{
            type: Number,
            required: [true, "La nomina es obligatoria"],
            min: [0, "La nomina no puede ser negativa"],
            default: 0,
            validate: {
                validator: Number.isInteger,
                message: "La nomina debe ser un número entero"
            }
        },

        nombre: {
            type: String,
            required: [true, 'El nombre es obligatorio'],
            trim: true,
            minlength: [3, 'El nombre debe tener al menos 3 caracteres'],
            maxlength: [70, 'El nombre no puede exceder los 50 caracteres'],
        },

        apellido: {
            type: String,
            required: [true, 'El apellido es obligatorio'],
            trim: true,
            minlength: [3, 'El apellido debe tener al menos 3 caracteres'],
            maxlength: [70, 'El apellido no puede exceder los 50 caracteres'],  
        },

        area: {
            type: String,
            required: [true, 'El área es obligatoria'],
            trim: true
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

    });

    module.exports = mongoose.model(
        "Admin",
        adminSchema,
        "admins"
    );