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
    const decodificado = jwt.verify(token, process.env.JWT_SECRET);
    
    // Guardamos los datos del usuario en req.usuario para usarlos en la ruta final
    req.usuario = decodificado; 
    next();
  } catch (error) {
    res.status(403).json({ mensaje: 'Token inválido o expirado' });
  }
}

module.exports = { verificarToken };