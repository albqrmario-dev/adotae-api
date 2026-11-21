import { Request, Response } from "express";
import * as animalService from "../services/animalService";

export async function recuperarTodos(req: Request, res: Response) {
  const animais = await animalService.recuperarTodos();
  return res.status(200).json(animais);
}

export async function recuperarPorId(req: Request, res: Response) {
  const animal = await animalService.recuperarPorId(String(req.params.id));
  if (!animal) {
    return res.status(404).json({ mensagem: "Animal não encontrado" });
  }
  return res.status(200).json(animal);
}

export async function cadastrar(req: Request, res: Response) {
  const animal = await animalService.cadastrar(req.body);
  return res.status(201).json(animal);
}

export async function atualizarPorId(req: Request, res: Response) {
  const animal = await animalService.atualizarPorId(String(req.params.id), req.body);
  if (!animal) {
    return res.status(404).json({ mensagem: "Animal não encontrado" });
  }
  return res.status(200).json(animal);
}

export async function removerPorId(req: Request, res: Response) {
  const animal = await animalService.removerPorId(String(req.params.id));
  if (!animal) {
    return res.status(404).json({ mensagem: "Animal não encontrado" });
  }
  return res.status(204).send();
}
