const mongoose = require('mongoose');

const materiaSchema = new mongoose.Schema(
    {
        nombre: {
            type: String,
            required: [true, 'El nombre es obligatorio'],
            trim: true,
            minlength: [3, 'El nombre debe tener al menos 3 caracteres'],
            maxlength: [70, 'El nombre no puede exceder los 50 caracteres'],
        },

        carrera: {
            type: String,
            required: [true, 'La carrera es obligatoria'],
            trim: true
        },

        nivel: {
            type: String,
            required: [true, 'El nivel es obligatorio'],
            trim: true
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

        creditos: {
            type: Number,
            required: [true, 'Los créditos son obligatorios'],
            min: [0, 'Los créditos no pueden ser negativos'],
            default: 0
        },

        especialidad: {
            type: String,
            required: [true, 'La especialidad es obligatoria'], 
            trim: true,
            default: 'Ninguna'
        }

    });

    module.exports = mongoose.model(
        "Materia",
        materiaSchema,
        "materias"
    );