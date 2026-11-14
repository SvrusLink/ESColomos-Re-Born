const jwt = require('jsonwebtoken');

// Función Middleware
function verificarToken(req, res, next) {
  // Leer el header de autorización
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Separa "Bearer" del "token"

  if (!token) {
    return res.status(401).json({ mensaje: 'Acceso denegado. No hay token.' });
  }

  try {
    // Verifica si el token fue firmado con tu secreto
    const decodificado = jwt.verify(token, process.env.JWT_SECRET || 'mi_secreto_super_seguro');
    
    // Guardamos los datos del usuario en req.usuario para usarlos en la ruta final
    req.usuario = decodificado; 
    next(); // Deja que la ruta continúe
  } catch (error) {
    res.status(403).json({ mensaje: 'Token inválido o expirado' });
  }
}

// Así lo usas para proteger una ruta específica:
app.get('/ceti/alumnos', verificarToken, async (req, res) => {
  // Si el código llega hasta aquí, es porque verificarToken ejecutó next()
  console.log('El usuario que hace la petición tiene el rol:', req.usuario.rol);
  // ... lógica de tu base de datos ...
});