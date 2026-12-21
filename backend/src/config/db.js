import mongoose from "mongoose"

export async function connectDB() { //conectamos a Mongo con la variable del env
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Conectado a MONGO");
}

//server y seed necesitan estar conectados. Hacemos una función compartida para no tener que hacer los cambios dos veces

