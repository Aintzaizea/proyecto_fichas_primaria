import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import Materia from '../models/Materia.js';

const materias = [
  { nombre: 'Lengua', color: '#E53935' },
  { nombre: 'Matemáticas', color: '#1E88E5' },
  { nombre: 'Inglés', color: '#FDD835' },
  { nombre: 'Conocimiento del medio', color: '#43A047' },
];

async function seed() {
  try {
    await connectDB();

    for (const materia of materias) {
      await Materia.updateOne(
        { nombre: materia.nombre },
        { $set: materia },
        { upsert: true }
      );
    }

    console.log(`Materias cargadas: ${materias.length}`);
  } catch (error) {
    console.error('Error en el seed:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();