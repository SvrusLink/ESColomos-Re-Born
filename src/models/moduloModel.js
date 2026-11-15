const mongoose = require('mongoose');

const moduloSchema = new mongoose.Schema(
    {
        materia_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Materia',
            required: [true, 'El ID de la materia es obligatorio']
        },

        maestro_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Maestro',
            required: [true, 'El ID del maestro es obligatorio']
        },
        
        aula: {
            type: String,
            required: [true, 'El aula es obligatoria'],
            trim: true,
            minlength: [3, 'El aula debe tener al menos 3 caracteres'],
            maxlength: [70, 'El aula no puede exceder los 50 caracteres'],
        },

        grupo: {
            type: String,
            required: [true, 'El grupo es obligatorio'],
            trim: true
        },

        hora_inicio: {
            type: String,
            required: [true, 'La hora de inicio es obligatoria'],
            trim: true
        },

        hora_salida: {
            type: String,
            required: [true, 'La hora de salida es obligatoria'],
            trim: true
        },

        tipo:{
            type: String,
            required: [true, 'El tipo es obligatorio'],
            trim: true
        },

        dia: {
            type: String,
            required: [true, 'El día es obligatorio'],
            trim: true
        }

    });

    module.exports = mongoose.model(
        "Modulo",
        moduloSchema,
        "modulos"
    );