import mongoose from "mongoose"
import bcrypt from "bcryptjs";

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

usuarioSchema.pre('save', async function () { //si la pass no cambia, no la cifra de nuevo y esto se ejecuta antes de guardar (presave)
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 10); //el 10 es un salt, un dato aleatorio que se mezcla con la contraseña y es el valor más habitual
});

usuarioSchema.methods.compararPassword = function (password) { //compara la contraseña escrita con el hash guardado (no se puede arrow function porque no funciona con this)
  return bcrypt.compare(password, this.password);
};

usuarioSchema.set('toJSON', { //cuando se convierte a JSON,se elimina la contraseña, así el hash no se filtra ni por error
  transform: (doc, ret) => {
    delete ret.password;
    return ret;
  },
});


export default mongoose.model('Usuario', usuarioSchema);