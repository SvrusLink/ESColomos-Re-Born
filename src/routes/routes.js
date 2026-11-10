const express = require("express");
const Alumno = require("../models/alumnoModel");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const alumnos = await Alumno.find().sort({
      createdAt: -1
    });

    return res.status(200).json({
      total: alumnos.length,
      alumnos
    });
  } catch (error) {
    console.error("Error al consultar alumnos:", error.message);

    return res.status(500).json({
      mensaje: "Error al consultar los alumnos"
    });
  }
});

module.exports = router;