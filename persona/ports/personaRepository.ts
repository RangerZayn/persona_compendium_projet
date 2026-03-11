import { IPersonaRepository } from "../ports/IPersonaRepository";
import { Persona } from "../domain/persona.ts";

export class PersonaAPIRepository implements IPersonaRepository {
  private API_URL = "https://persona-compendium.onrender.com/personas/";
  async getAllPersonas(): Promise<Persona[]> {
    try {
      const response = await fetch(this.API_URL);

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data: Persona[] = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching personas:", error);
      return [];
    }
  }
}
