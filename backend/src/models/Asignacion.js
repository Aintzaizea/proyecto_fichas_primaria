import mongoose from 'mongoose';

const asignacionSchema = new mongoose.Schema({
  profesor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario',
    required: [true, 'El profesor es obligatorio'],
  },
  materia: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Materia',
    required: [true, 'La materia es obligatoria'],
  },
  nivel: {
    type: Number,
    required: [true, 'El nivel es obligatorio'],
    min: [1, 'El nivel mínimo es 1'], //porque sólo tenemos 3 niveles (1º, 2º y 3º)
    max: [3, 'El nivel máximo es 3'], //en un futuro aumentaríamos a 6
  },
});

//índice único compuesto, el profe no puede tener dos veces la misma combinación de nivel y materia
asignacionSchema.index({ profesor: 1, materia: 1, nivel: 1 }, { unique: true });

//el 3er argumento es para que Mongoose no le llame asignacions por tema de inglés
export default mongoose.model('Asignacion', asignacionSchema, 'asignaciones');