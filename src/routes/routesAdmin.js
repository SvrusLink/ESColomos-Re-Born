const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { getDb } = require('../../config/db');

router.post("/auth", async (req, res) => {
  try {
    const { nomina, contraseña } = req.body;

    const db = getDb();
    const coleccion = db.collection('Administradores');

    const admin = await coleccion.findOne({ nomina: nomina });
    if (!admin) {
      return res.status(401).json({ mensaje: 'Nomina incorrecto' });
    }

    if (!contraseña==admin.password) {
      return res.status(401).json({ mensaje: 'Contraseña incorrecta' });
    }

    const token = jwt.sign(
      { id: admin.nomina, rol: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: '6h' }
    );

    const { password, ...datosAdmin } = admin;

    res.status(200).json({
      mensaje: 'Login exitoso',
      token,
      admin: datosAdmin
    });

  } catch (error) {
    console.error('Error en el login:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});


module.exports = router;