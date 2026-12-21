import jwt from 'jsonwebtoken';
import Usuario from '../models/Usuario.js';

function crearToken(usuario) { //creamos un JWT con el id y el rol del usuario
  return jwt.sign(
    { id: usuario._id, rol: usuario.rol },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
}

function datosUsuario(usuario) { //aquí devolvemos los datos públicos del usuario
  return {
    id: usuario._id,
    nombre: usuario.nombre,
    email: usuario.email,
    rol: usuario.rol,
    cambiarPassword: usuario.cambiarPassword,
  };
}

//REGISTRO DE USUARIO PADRE/MADRE (rol inicial padre, quise poner ppr defecto ambos e imposible)
export async function register(req, res) {
  try {
    const { nombre, email, password } = req.body;

    if (!nombre || !email || !password) {
      return res.status(400).json({ mensaje: 'Nombre, email y contraseña son obligatorios' });
    }

    const existe = await Usuario.findOne({ email });
    if (existe) {
      return res.status(409).json({ mensaje: 'El email ya está registrado' });
    }

    const usuario = await Usuario.create({ nombre, email, password });
    const token = crearToken(usuario);

    res.status(201).json({ token, usuario: datosUsuario(usuario) });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al registrar el usuario', error: error.message });
  }
}


//INICIO DE SESIÓN CON EMAIL Y CONTRASEÑA
export async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ mensaje: 'El email y la contraseña son obligatorios' });
    }

    const usuario = await Usuario.findOne({ email });
    if (!usuario) {
      return res.status(401).json({ mensaje: 'El usuario o contraseña está incorrecto' });
    }

    if (!usuario.activo) {
      return res.status(403).json({ mensaje: 'La cuenta está bloqueada' });
    }

    const coincide = await usuario.compararPassword(password);
    if (!coincide) {
      return res.status(401).json({ mensaje: 'El usuario o contraseña está incorrecto' });
    }

    const token = crearToken(usuario);
    res.json({ token, usuario: datosUsuario(usuario) });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al iniciar sesión', error: error.message });
  }
}

