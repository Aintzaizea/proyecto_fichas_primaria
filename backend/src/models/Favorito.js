import mongoose from 'mongoose';

const favoritoSchema = new mongoose.Schema(
  {
    usuario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Usuario',
      required: [true, 'El usuario es obligatorio'],
    },
    ficha: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Ficha',
      required: [true, 'La ficha es obligatoria'],
    },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

//como en Asignacion, un usuario no puede guardar dos veces en favoritos
favoritoSchema.index({ usuario: 1, ficha: 1 }, { unique: true });

export default mongoose.model('Favorito', favoritoSchema);