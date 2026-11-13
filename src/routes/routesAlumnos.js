const express = require("express");
const router = express.Router();
const { getDb } = require('../../config/db');
//const Alumno = require("../models/alumnoModel");

router.get("/", async (req, res) => {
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

module.exports = router;