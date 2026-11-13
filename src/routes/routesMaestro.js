const express = require("express");
const router = express.Router();
const { getDb } = require('../../config/db');
const mongoose = require("mongoose");
const Maestro = require('../models/maestroModel');

router.get("/", async (req, res) => {
  try {
    const db = getDb();
    const coleccion = db.collection('Maestros');
    const listaMaestros = await coleccion.find({}).toArray();
    res.status(200).json(listaMaestros);

  } catch (error) {
    console.error("Error al consultar maestros:", error.message);

    return res.status(500).json({
      mensaje: "Error al consultar los maestros"
    });
  }
});

router.get("/:nomina", async (req, res) => {
  try {
    const db = getDb();
    const nomina = parseInt(req.params.nomina);
    const coleccion = db.collection('Maestros');
    const maestro = await coleccion.findOne({ nomina: nomina });

    if (!maestro) {
      return res.status(404).json({
        mensaje: "Maestro no encontrado"
      });
    }

    res.status(200).json(maestro);

  } catch (error) {
    console.error("Error al consultar maestro:", error.message);
    return res.status(500).json({
      mensaje: "Error al consultar el maestro"
    });
  }
});

//post
router.post("/", async (req, res) => {
  try {
    const db = getDb();
    const coleccion = db.collection('Maestros');
    const nuevoMaestro = new Maestro(req.body);
    const maestroGuardado = await coleccion.insertOne(nuevoMaestro);

    return res.status(201).json({
        mensaje: "Maestro creado exitosamente",
        maestro: maestroGuardado
    });

  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        mensaje: "Error de validación",
        detalles: error.message
      });
    }

    console.error("Error al crear maestro:", error.message);
    return res.status(500).json({
      mensaje: "Error al crear el maestro"
    });
  }
});

router.put("/:nomina", async (req, res) => {
  try {
    const db = getDb();
    const coleccion = db.collection('Maestros');
    const nomina = parseInt(req.params.nomina);
    const datosActualizados = req.body;
    const maestroActualizado = await coleccion.updateOne(
      { nomina: nomina },
      { $set: datosActualizados }
    );

    if (maestroActualizado.matchedCount === 0) {
      return res.status(404).json({
        mensaje: "Maestro no encontrado"
      });
    }
    if (maestroActualizado.modifiedCount === 0) {
      return res.status(200).json({
        mensaje: "No se realizaron cambios en el maestro",
        maestro: maestroActualizado
      });
    }

    res.status(200).json({
      mensaje: "Maestro actualizado exitosamente",
      maestro: maestroActualizado
    });

  } catch (error) {
    console.error("Error al actualizar maestro:", error.message);
    return res.status(500).json({
      mensaje: "Error al actualizar el maestro"
    });
  }
});

router.delete("/:nomina", async (req, res) => {
  try {
    const db = getDb();
    const coleccion = db.collection('Maestros');
    const nomina = parseInt(req.params.nomina);
    const maestroEliminado = await coleccion.deleteOne({ nomina: nomina });

    if(!maestroEliminado){
        return res.status(404).json({mensaje: "No existe un maestro con esa nómina"});
    }

    res.status(200).json({
      mensaje: "Maestro eliminado exitosamente"
    });

  } catch (error) {
    console.error("Error al eliminar maestro:", error.message);
    return res.status(500).json({
      mensaje: "Error al eliminar el maestro"
    });
  }
});

module.exports = router;