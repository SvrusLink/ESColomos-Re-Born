require('dotenv').config();

const express = require("express");
const { conectarDB, getDb } = require('./config/db');

const app = express();
const PORT = process.env.PORT;
const rutasAlumnos = require('./src/routes/routesAlumnos');
const rutasMaestros = require('./src/routes/routesMaestro');
const path = require('path');

app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));
app.use('/ceti/alumnos', rutasAlumnos);
app.use('/ceti/maestros', rutasMaestros);
app.use(express.json());

/*app.get("/", (req, res) => {
  res.json({
    mensaje: "ESColomos Abierto"
  });
});*/

async function iniciarServidor() {
  try {
    await conectarDB();

    app.listen(PORT, () => {
      console.log(
        `Servidor disponible en http://localhost:${PORT}`
      );
    });
  } catch (error) {
    console.error("Error al iniciar:", error.message);
    process.exit(1);
  }
}

iniciarServidor();