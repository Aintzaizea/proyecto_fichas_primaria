import mongoose from 'mongoose';

const fichaSchema = new mongoose.Schema(
    {
        titulo: {
            type: String,
            required: [true, 'El título es obligatorio'],
            trim: true,
        },
        descripcion: {
            type: String,
            trim: true,
        },
        materia: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Materia',
            required: [true, 'La materia es obligatoria'],
        },
        nivel: {
            type: Number,
            required: [true, 'El nivel es obligatorio'],
            min: [1, 'El nivel mínimo es 1'],
            max: [3, 'El nivel máximo es 3'],
        },
        contenido: {
            type: String,
            required: [true, 'El contenido es obligatorio'],
        },
        autor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Usuario', //de quién es la ficha
            required: [true, 'El autor es obligatorio'],
        },
        estado: {
            type: String,
            enum: { //sólo contemplo 3 estados de la publicación
                values: ['pendiente', 'publicada', 'rechazada'],
            },
            default: 'pendiente', //está por defecto hasta que cambie su estado
        },
        motivoRechazo: { //es obligatorio dar el motivo de rechazo
            type: String,
            trim: true,
            
        },
        revisadaPor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Usuario', //el editor que la revisó
        },
    },
    { timestamps: true }
);

export default mongoose.model('Ficha', fichaSchema);