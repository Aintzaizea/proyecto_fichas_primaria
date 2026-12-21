import express from "express";
import cors from "cors";
import authRoutes from './routes/authRoutes.js'
const app = express ();

app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);

app.get("/api/health", (req, res) => { //comprueba que el server funciona
    res.json({status: "OK"})
})

export default app;

