import mongoose from "mongoose"
const materiaSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: [true, "El nombre es obligatorio"],
        unique: true,
        trim: true, // quita los espacios al principio y al final antes de guardar
    },
    color: {
        type: String,
        required: [true, "El color es obligatorio"],
    }
})

export default mongoose.model('Materia', materiaSchema);