import { Persona } from "./domain/persona.js";

export interface IPersonaRepository {
  getAllPersonas(): Promise<Persona[]>;
}
