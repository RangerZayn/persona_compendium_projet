import { OptionCompetence } from "../DecoCompetence.js";
import { PuissanceType } from "../iCompetence.js";
import { Competence } from "../iCompetence.js";

export class Faible extends OptionCompetence {
  constructor(competence: Competence) {
    super(competence);
  }
  
  getDescription(): string {
    return this.competence.getDescription().replace("(puissance)", "faible");
  }
  
  getRacine(): string {
    return this.competence.getRacine();
  }
  
  override getPuissance(): PuissanceType {
    return PuissanceType.MOYEN;
  }
  
  override getCout(): number {
    // Moyen coûte 2x le prix de base
    return this.competence.getCout() * 2;
  }
}
