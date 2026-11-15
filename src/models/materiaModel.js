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

        turno: {
            type: String,
            required: [true, 'El turno es obligatorio'],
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
        },

        maestro_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Maestro',
            required: [true, 'El ID del maestro es obligatorio']
        },

    });

    module.exports = mongoose.model(
        "Materia",
        materiaSchema,
        "materias"
    );