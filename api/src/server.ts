import express from "express";
import dotenv from "dotenv"

dotenv.config()

const app = express();

const PORT = Number(process.env.PORT ?? 3000)

app.use(express.json());

app.get("/health", (req, res) => res.send("API RODANDO")); 

app.listen(PORT, () => console.log("API rodando"));