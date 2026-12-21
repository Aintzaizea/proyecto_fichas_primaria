import jwt from 'jsonwebtoken';
import Usuario from '../models/Usuario.js';

//protege rutas: solo deja pasar a gente con un token válido

export async function proteger(req, res, next) {
  try {
    const cabecera = req.headers.authorization || '';

    if (!cabecera.startsWith('Bearer ')) { //si no tiene formato bearer, lo rechaza
      return res.status(401).json({ mensaje: 'No hay token de acceso' });
    }

    const token = cabecera.split(' ')[1]; //con esto separamos bearer del token y se queda con lo último
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const usuario = await Usuario.findById(payload.id).select('-password');

    if (!usuario || !usuario.activo) { //mira a ver si el usuario existe, ya que el token puede estar bien pero el usuario no
      return res.status(401).json({ mensaje: 'Usuario no válido o bloqueado' });
    }

    req.usuario = usuario;  //guarda el usuario en la petición para que los siguientes controladores lo usen 
    next();

  } catch (error) {
    res.status(401).json({ mensaje: 'Token no válido o caducado' });
  }
}


//comprueba que el usuario tenga uno de los roles permitidos.
export function autorizar(...roles) { //El rest agrupa todos los argumentos en un array
  return (req, res, next) => {
    if (!req.usuario) {
      return res.status(401).json({ mensaje: 'No autenticado' });
    }

    //comprueba si el rol está en la lista de permitidos.
    if (!roles.includes(req.usuario.rol)) {
      return res.status(403).json({ mensaje: 'No tienes permiso para esta acción' });
    }

    next();
  };
}

