import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import Materia from '../models/Materia.js';
import Usuario from '../models/Usuario.js';


//rellena la base de datos con datos iniciales de ejemplo
const materias = [
  { nombre: 'Lengua', color: '#E53935' },
  { nombre: 'Matemáticas', color: '#1E88E5' },
  { nombre: 'Inglés', color: '#FDD835' },
  { nombre: 'Conocimiento del medio', color: '#43A047' },
];

const usuarios = [ //ejemplos de usuarios diferentes
  { nombre: 'Admin', email: 'admin@fichas.com', password: 'Admin1234', rol: 'admin' },
  { nombre: 'Aintzane editora', email: 'editor@fichas.com', password: 'Editor1234', rol: 'editor' },
  { nombre: 'Aintzane profesora', email: 'profesor@fichas.com', password: 'Profesor1234', rol: 'profesor' },
  { nombre: 'Aintzane mamá', email: 'padre@fichas.com', password: 'Padre1234', rol: 'padre' },
];



async function seed() {
  try {
    await connectDB();
//recorremos las materias y si encuentra una con ese nombre, se puede actualizar
    for (const materia of materias) { 
      await Materia.updateOne(
        { nombre: materia.nombre },
        { $set: materia },
        { upsert: true }
      );
    }

    //recorre los usuarios de ejemplo  y lo busca
    for (const datos of usuarios) {
      const existe = await Usuario.findOne({ email: datos.email });

      //lo crea si no existe
      if (!existe) {
        await Usuario.create(datos);
        console.log(`Usuario creado: ${datos.email} (${datos.rol})`);
      }
    }

    console.log(`Materias cargadas: ${materias.length}`); //nos dice en consola cuantas materias se han cargado
  } catch (error) {
    console.error('Error en el seed:', error.message);
    process.exitCode = 1; //el num1 es que hay error, si no sería 0
  } finally {
    await mongoose.disconnect();
  }
}

seed();