import { Persona } from "../domain/persona.ts";
import { IPersonaRepository } from "../ports/IPersonaRepository";

export class CompendiumService {
  private _personas: Persona[] = [];
  private repository: IPersonaRepository;

  constructor(repository: IPersonaRepository) {
    this.repository = repository;
  }

  async loadPersonas(): Promise<void> {
    let personas = await this.repository.getAllPersonas();

    if (personas.length === 0) {
      console.warn("No personas retrieved.");
      return;
    }

    this._personas = personas.slice(0, 30); // On récupère seulement les 30 premières
    console.log(`✅ ${this._personas.length} personas récupérées.`);
  }

  get personas(): Persona[] {
    return this._personas;
  }
}
