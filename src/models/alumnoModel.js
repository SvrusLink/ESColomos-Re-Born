const mongoose = require('mongoose');

const alumnoSchema = new mongoose.Schema(
    {
        registro:{
            type: String,
            required: [true, "El registro es obligatorio"],
            min: [0, "El registro no puede ser negativo"],
            default: 0,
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

        grupo: {
            type: String,
            required: [true, 'El grupo es obligatorio'],
            trim: true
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
        },
        
        creditos: {
            type: String,
            required: [true, 'Los créditos son obligatorios'],
            trim: true
        },

        promedio: {
            type: Number,
            required: [true, 'El promedio es obligatorio'],            

        },

        avatar: {
            type: String,
            required: [true, 'Los créditos son obligatorios'],
            trim: true
        }

    });

    module.exports = mongoose.model(
        "Alumno",
        alumnoSchema,
        "alumnos"
    );