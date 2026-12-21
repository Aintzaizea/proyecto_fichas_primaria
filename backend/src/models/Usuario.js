import mongoose from "mongoose"

const usuarioSchema = new mongoose.Schema(
    {
        nombre: {
            type: String,
            required: [true, 'El nombre es obligatorio'],
            trim: true,
        },
        email: {
            type: String,
            required: [true, 'El email es obligatorio'],
            unique: true,
            lowercase: true, //para que convivan may. y min. (Aintz@x.com es la misma que aintz@x.com)
            trim: true,
        },
        password: {
            type: String,
            required: [true, 'La contraseña es obligatoria'],
        },
        rol: {
            type: String,
            enum: { //solo admite estos 4 roles
                values: ['padre', 'profesor', 'editor', 'admin']
            },
            default: 'padre',
        },
        activo: {
            type: Boolean,
            default: true, //false para bloquear a usuario si hiciera falta
        },
        cambiarPassword: { 
            type: Boolean,
            default: false, //pasará a true cuando admin cree la pass provisional
        },
    },
    { timestamps: true } //activa las marcas de tiempo (fecha y hora) automáticas
);


export default mongoose.model('Usuario', usuarioSchema);