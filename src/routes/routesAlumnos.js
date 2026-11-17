const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const { getDb } = require('../../config/db');
const Alumno = require('../models/alumnoModel');
const { ObjectId } = require('mongodb');
const { verificarToken } = require('../../middleware/auth');



router.get("/", verificarToken, async (req, res) => {
  if (req.usuario.rol = "alumno") {
    return res.status(403).json({
      mensaje: "Los alumnos no tienen permitido acceder"
    });
  } else if (req.usuario.rol = "admin") {
    console.log("Usuario administrador")
  } else {
    return res.status(403).json({
      mensaje: "Rol desconocido"
    });
  }

  try {
    const db = getDb();
    const coleccion = db.collection('Alumnos');
    const listaAlumnos = await coleccion.find({}).toArray();
    res.status(200).json(listaAlumnos);

  } catch (error) {
    console.error("Error al consultar alumnos:", error.message);

    return res.status(500).json({
      mensaje: "Error al consultar los alumnos"
    });
  }
});

router.get("/:registro", async (req, res) => {
  try {
    const db = getDb();
    const reg = req.params.registro;
    const coleccion = db.collection('Alumnos');
    const alumno = await coleccion.findOne({ registro: reg });

    if (!alumno) {
      return res.status(404).json({ mensaje: 'No existe un alumno con esa matrícula' });
    }

    res.status(200).json(alumno);

  } catch (error) {
    console.error("Error al consultar el alumno", error.message);

    return res.status(500).json({
      mensaje: "Error al consultar al alumno"
    });
  }
});

router.post("/", verificarToken, async (req, res) => {
  if (req.usuario.rol = "alumno") {
    return res.status(403).json({
      mensaje: "Los alumnos no tienen permitido acceder"
    });
  } else if (req.usuario.rol = "admin") {
    console.log("Usuario administrador")
  } else {
    return res.status(403).json({
      mensaje: "Rol desconocido"
    });
  }

  try {
    const db = getDb();
    const coleccion = db.collection('Alumnos');
    const nuevoAlumno = new Alumno(req.body);
    nuevoAlumno.password = await bcrypt.hash(nuevoAlumno.password, 10);
    const resultado = await coleccion.insertOne(nuevoAlumno);

    return res.status(201).json({
      mensaje: "Alumno registrado correctamente",
      producto: resultado
    });

  } catch (error) {
    if (
      error.name === "ValidationError" ||
      error.name === "CastError"
    ) {
      return res.status(400).json({
        mensaje: "Los datos del Alumno no son válidos",
        detalle: error.message
      });
    }

    console.error("Error al registrar Alumno:", error.message);

    return res.status(500).json({
      mensaje: "Error al registrar al Alumno"
    });
  }
});

router.delete("/:registro", verificarToken, async (req, res) => {
  if (req.usuario.rol = "alumno") {
    return res.status(403).json({
      mensaje: "Los alumnos no tienen permitido acceder"
    });
  } else if (req.usuario.rol = "admin") {
    console.log("Usuario administrador")
  } else {
    return res.status(403).json({
      mensaje: "Rol desconocido"
    });
  }

  try {
    const db = getDb();
    const reg = req.params.registro;
    const coleccion = db.collection('Alumnos');
    const alumno = await coleccion.deleteOne({ registro: reg });

    if (!alumno) {
      return res.status(404).json({ mensaje: 'No existe un alumno con esa matrícula' });
    }

    res.status(200).json(alumno);

  } catch (error) {
    console.error("Error al eliminar el alumno", error.message);

    return res.status(500).json({
      mensaje: "Error al eliminar al alumno"
    });
  }
});

router.put("/:registro", verificarToken, async (req, res) => {
  if (req.usuario.rol = "alumno") {
    return res.status(403).json({
      mensaje: "Los alumnos no tienen permitido acceder"
    });
  } else if (req.usuario.rol = "admin") {
    console.log("Usuario administrador")
  } else {
    return res.status(403).json({
      mensaje: "Rol desconocido"
    });
  }

  try {
    const db = getDb();
    const coleccion = db.collection('Alumnos');
    const reg = req.params.registro;
    req.body.password = await bcrypt.hash(req.body.password, 10);
    const nuevosDatos = req.body;
    const filtro = { registro: reg };
    const actualizacion = { $set: nuevosDatos };
    const resultado = await coleccion.updateOne(filtro, actualizacion);

    if (resultado.matchedCount === 0) {
      return res.status(404).json({ mensaje: 'No se encontró ningún Alumno con ese registro' });
    }

    if (resultado.modifiedCount === 0) {
      return res.status(200).json({ mensaje: 'Los datos ingresados fueron iguales y el Alumno no fue actualizado' });
    }

    res.status(200).json({
      mensaje: 'Alumno actualizado correctamente',
      cambios: resultado.modifiedCount
    });

  } catch (error) {
    console.error('Error al actualizar alumno por registro:', error);
    res.status(500).json({ error: 'Hubo un error en el servidor al intentar actualizar' });
  }
});

router.post("/auth", async (req, res) => {
  try {
    const { registro, contraseña } = req.body;

    const db = getDb();
    const coleccion = db.collection('Alumnos');

    const alumno = await coleccion.findOne({ registro: registro });
    if (!alumno) {
      return res.status(401).json({ mensaje: 'Registro incorrecto' });
    }

    const esValida = await bcrypt.compare(contraseña, alumno.password);

    if (!esValida) {
      return res.status(401).json({ mensaje: 'Contraseña incorrecta' });
    }

    const token = jwt.sign(
      { id: alumno.registro, rol: "alumno" },
      process.env.JWT_SECRET,
      { expiresIn: '30m' }
    );

    const { password, ...datosAlumnos } = alumno;

    res.status(200).json({
      mensaje: 'Login exitoso',
      token,
      alumno: datosAlumnos
    });

  } catch (error) {
    console.error('Error en el login:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

router.get("/:registro/horario", async (req, res) => {
  try {
    const db = getDb();
    const reg = req.params.registro;
    const coleccion = db.collection('Alumnos');
    const coleccionMod = db.collection('Modulos');

    const alumno = await coleccion.findOne({ registro: reg });

    if (!alumno) {
      return res.status(404).json({
        mensaje: "Alumno no encontrado"
      });
    }

    const modulos = await coleccionMod.find({ grupo: alumno.grupo }).toArray();

    const horario = [];

    for (const mod of modulos) {
      const materia = await db.collection('Materias').findOne({ _id: mod.materia });
      const maestro = await db.collection('Maestros').findOne({ _id: mod.maestro });

      horario.push({
        dia: mod.dia,
        hora_inicio: mod.hora_inicio,
        hora_salida: mod.hora_salida,
        aula: mod.aula,
        materia: materia ? materia.nombre : 'Sin materia',
        maestro: maestro ? `${maestro.nombre} ${maestro.apellido}` : 'Sin maestro',
        tipo: mod.tipo
      });
    }
    res.status(200).json({ grupo: alumno.grupo, horario });

  } catch (error) {
    console.error('Error all obtener horario', error);
    res.status(500).json({
      error: 'Error interno del servidor'
    });
  }
});

module.exports = router;