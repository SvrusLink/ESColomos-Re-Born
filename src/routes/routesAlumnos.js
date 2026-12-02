const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const { getDb } = require('../../config/db');
const Alumno = require('../models/alumnoModel');
const { ObjectId } = require('mongodb');
const { verificarToken } = require('../../middleware/auth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const carpetaBanner = path.join(__dirname, '../../public/img/alumnos/banner');
fs.mkdirSync(carpetaBanner, { recursive: true });

const storageBanner = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, carpetaBanner);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `banner-${req.params.registro}-${Date.now()}${ext}`);
  }
});

const fileFilterBanner = (req, file, cb) => {
  const permitidos = ['image/jpeg', 'image/png', 'image/webp'];
  if (permitidos.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Solo se permiten imágenes JPG, PNG o WEBP'), false);
  }
};

const uploadBanner = multer({
  storage: storageBanner,
  fileFilter: fileFilterBanner,
  limits: { fileSize: 3 * 1024 * 1024 }
});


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

router.patch("/:registro", async (req, res) => {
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

router.post('/:registro/banner', verificarToken, (req, res, next) => {
  uploadBanner.single('banner')(req, res, (err) => {
    if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ mensaje: 'La imagen no debe superar los 3 MB.' });
    }
    if (err) {
      return res.status(400).json({ mensaje: err.message || 'Archivo no válido.' });
    }
    next();
  });
}, async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ mensaje: 'No se recibió ninguna imagen.' });
    }

    const db = getDb();
    const coleccion = db.collection('Alumnos');
    const reg = req.params.registro;
    const nombreArchivo = req.file.filename;

    const resultado = await coleccion.updateOne(
      { registro: reg },
      { $set: { banner: nombreArchivo } }
    );

    if (resultado.matchedCount === 0) {
      return res.status(404).json({ mensaje: 'No existe un alumno con ese registro.' });
    }

    return res.status(200).json({
      mensaje: 'Banner actualizado correctamente.',
      banner: nombreArchivo
    });
  } catch (error) {
    console.error('Error al actualizar banner:', error);
    return res.status(500).json({ mensaje: 'Error interno al guardar el banner.' });
  }
});

router.get("/:registro/horario", verificarToken, async (req, res) => {
  if (req.usuario.rol = "alumno") {
    console.log("Usuario alumno")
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
    console.error('Error al obtener horario', error);
    res.status(500).json({
      error: 'Error interno del servidor'
    });
  }
});

router.get("/:registro/calificaciones", verificarToken, async (req, res) => {
  if (req.usuario.rol = "alumno") {
    console.log("Usuario alumno")
  } else if (req.usuario.rol = "admin") {
    console.log("Usuario administrador")
  } else {
    return res.status(403).json({
      mensaje: "Rol desconocido"
    });
  }

  try{
    const db = getDb();
    const reg = req.params.registro;
    const coleccion = db.collection('Alumnos');
    const coleccionCalif = db.collection('Calificaciones');

    const alumno = await coleccion.findOne({ registro: reg });

    if (!alumno) {
      return res.status(404).json({
        mensaje: "Alumno no encontrado"
      });
    }

    const docsCalif = await coleccionCalif.find({alumno_id: alumno._id}).toArray();

    const calificaciones = [];

    for(const docs of docsCalif){
      const materia = await db.collection('Materias').findOne({_id: docs.materia_id});
      const maestro = materia ? await db.collection('Maestros').findOne({ _id: materia.maestro_id }) : null;

      calificaciones.push({
        materia: materia ? materia.nombre : 'Sin materia',
        maestro: maestro ? `${maestro.nombre} ${maestro.apellido}` : 'Sin maestro',
        califPP: docs.califPP,
        califSP: docs.califSP,
        califTP: docs.califTP,
        faltaPP: docs.faltaPP,
        faltaSP: docs.faltaSP,
        faltaTP: docs.faltaTP,
        califFinal: docs.califFinal
      });
    }

    return res.status(200).json({
      grupo: alumno.grupo,
      calificaciones
    });

  }catch(error){
    console.error('Error al obtener las calificaciones', error);
    res.status(500).json({
      error: 'Error interno del servidor'
    });
  }

});

router.get("/:registro/materias", verificarToken, async (req, res) => {
  if (req.usuario.rol = "alumno") {
    console.log("Usuario alumno")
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
    const coleccionMod = db.collection('Modulos');

    const alumno = await coleccion.findOne({ registro: reg });

    if (!alumno) {
      return res.status(404).json({
        mensaje: "Alumno no encontrado"
      });
    }

    const modulos = await coleccionMod.find({ grupo: alumno.grupo }).toArray();

    const materias = [];

    for (const mod of modulos) {
      const materia = await db.collection('Materias').findOne({ _id: mod.materia });
      const maestro = await db.collection('Maestros').findOne({ _id: mod.maestro });

      materias.push({
        materia: materia ? materia.nombre : 'Sin materia',
        maestro: maestro ? `${maestro.nombre} ${maestro.apellido}` : 'Sin maestro',
        tipo: mod.tipo
      });
    }
    res.status(200).json({ grupo: alumno.grupo, materias });

  } catch (error) {
    console.error('Error al obtener materias', error);
    res.status(500).json({
      error: 'Error interno del servidor'
    });
  }
});

router.get("/:registro/avisos", verificarToken, async (req, res) => {
  if (req.usuario.rol = "alumno") {
    console.log("Usuario alumno")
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
    const coleccionAvisos = db.collection('Avisos');
    const alumno = await coleccion.findOne({ registro: reg });

    if (!coleccionAvisos) {
      return res.status(404).json({
        mensaje: "No hay avisos"
      });
    }

    console.log(alumno.nivel)

    const avisos = await coleccionAvisos.find({nivel: alumno.nivel}).toArray();
    const listaAvisos = [];

    for (const aviso of avisos) {
      listaAvisos.push({
        titulo: aviso.titulo,
        cuerpo: aviso.cuerpo
      });
    }
    res.status(200).json({ listaAvisos });

  } catch (error) {
    console.error('Error al obtener avisos', error);
    res.status(500).json({
      error: 'Error interno del servidor'
    });
  }
});

/*
router.post('/mail', async (req, res) => {
  const { to, subject, } = req.body;

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; text-align: center; padding: 40px 20px; background-color: #f9f9f9;">
      <div style="max-width: 600px; margin: 0 auto; background: white; padding: 30px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
        <h2 style="color: #333;">Reestablecer Contraseña</h2>
        <p style="color: #555; font-size: 16px;">Este correo fue solicitado por el alumno para reestablecer la contraseña.</p>
        
        <a href="http://localhost:3000/recover/uppassword.html" style="display: inline-block; margin-top: 20px; padding: 14px 28px; background-color: #0072bc; color: white; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px;">
          Restablecer mi contraseña
        </a>
        
        <p style="margin-top: 30px; color: #999; font-size: 13px;">Este enlace expirará en 24 horas.</p>
      </div>
    </div>
  `;

  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: to,
      subject: subject,
      html: htmlBody
    });

    res.status(200).json({ message: 'Correo enviado con éxito', id: info.messageId });
  } catch (error) {
    console.error("Error enviando correo:", error);
    res.status(500).json({ message: 'Error interno al enviar el correo', error: error.toString() });
  }
});
*/

router.post('/mail', async (req, res) => {
  const { to, subject } = req.body;

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; text-align: center; padding: 40px 20px; background-color: #f9f9f9;">
      <div style="max-width: 600px; margin: 0 auto; background: white; padding: 30px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
        <h2 style="color: #333;">Reestablecer Contraseña</h2>
        <p style="color: #555; font-size: 16px;">Este correo fue solicitado por el alumno para reestablecer la contraseña.</p>
        
        <a href="${process.env.FRONTEND_URL}/recover/uppassword.html" style="display: inline-block; margin-top: 20px; padding: 14px 28px; background-color: #0072bc; color: white; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px;">
          Restablecer mi contraseña
        </a>
        
        <p style="margin-top: 30px; color: #999; font-size: 13px;">Este enlace expirará en 24 horas.</p>
      </div>
    </div>
  `;

  try {
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'api-key': process.env.BREVO_API_KEY,
        'content-type': 'application/json'
      },
      body: JSON.stringify({
        sender: { name: 'EsColomos ReBorn', email: process.env.EMAIL_USER }, // El correo que verificaste en Brevo
        to: [{ email: to }],
        subject: subject,
        htmlContent: htmlBody
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(JSON.stringify(data));
    }

    res.status(200).json({ message: 'Correo enviado con éxito', id: data.messageId });
  } catch (error) {
    console.error("Error enviando correo:", error);
    res.status(500).json({ message: 'Error interno al enviar el correo', error: error.message });
  }
});

module.exports = router;