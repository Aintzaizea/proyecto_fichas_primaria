import "dotenv/config.js"
import mongoose from "mongoose";
import app from "./src/app.js";

const PORT = process.env.PORT || 3000;

async function llamadaMongo() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Se ha conectado a MONGODB");
        app.listen(PORT, () => {
            console.log((`Servidor a la escucha en ${PORT}`));
        })

    } catch (error) {
        console.error("No está conectado a MongoDB", error.message);
        process.exit(1)
    }
}

llamadaMongo()