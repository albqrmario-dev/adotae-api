import express from "express";
import "dotenv/config";
import animalRoutes from "./routes/animalRoutes";
import { conectarBanco } from "./config/database";

const app = express();
app.use(express.json());
app.use("/animais", animalRoutes);

async function iniciarServidor() {
  await conectarBanco();
  app.listen(Number(process.env.PORT) || 3000, () => {
    console.log("API rodando na porta " + (process.env.PORT || 3000));
  });
}

iniciarServidor();
