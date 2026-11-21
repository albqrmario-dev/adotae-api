import { Router } from "express";
import * as animalController from "../controllers/animalController";

const router = Router();

router.get("/", animalController.recuperarTodos);
router.get("/:id", animalController.recuperarPorId);
router.post("/", animalController.cadastrar);
router.put("/:id", animalController.atualizarPorId);
router.delete("/:id", animalController.removerPorId);

export default router;
