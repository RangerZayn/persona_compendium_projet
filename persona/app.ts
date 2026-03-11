import { PersonaAPIRepository } from "./ports/personaRepository.ts";
import { CompendiumService } from "./domain/Compendium.ts";

(async () => {
  const repository = new PersonaAPIRepository();
  const compendiumService = new CompendiumService(repository);

  await compendiumService.loadPersonas();
  console.log(compendiumService.personas);
})();
