import { Persona } from "../domain/persona.ts";

export interface IPersonaRepository {
  getAllPersonas(): Promise<Persona[]>;
}