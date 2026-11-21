import { Animal, IAnimal } from "../models/Animal";

export function recuperarTodos() {
  return Animal.find();
}

export function recuperarPorId(id: string) {
  return Animal.findById(id);
}

export function cadastrar(dados: IAnimal) {
  return Animal.create(dados);
}

export function atualizarPorId(id: string, dados: IAnimal) {
  return Animal.findByIdAndUpdate(id, dados, { new: true });
}

export function removerPorId(id: string) {
  return Animal.findByIdAndDelete(id);
}
