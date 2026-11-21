import { Schema, model } from "mongoose";

export interface IAnimal {
  nome: string;
  especie: string;
  idade: number;
  porte: string;
  sexo: string;
  descricao: string;
  status: string;
  imagem: string;
  contato: string;
}

const animalSchema = new Schema<IAnimal>({
  nome: String,
  especie: String,
  idade: Number,
  porte: String,
  sexo: String,
  descricao: String,
  status: String,
  imagem: String,
  contato: String,
});

export const Animal = model<IAnimal>("Animal", animalSchema);
