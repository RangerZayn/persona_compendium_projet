import { OptionCompetence } from "../DecoCompetence.js";
import { PuissanceType } from "../iCompetence.js";
import { Competence } from "../iCompetence.js";

export class Moyen extends OptionCompetence {
  constructor(competence: Competence) {
    super(competence);
  }
  
  getDescription(): string {
    return this.competence.getDescription().replace("(puissance)", "moyens");
  }
  
  getRacine(): string {
    const racineBase = this.competence.getRacine();
    
    switch (racineBase) {
      case "Agi":
        return `${racineBase}lao`
      case "Zio":
        return `${racineBase}nga`
      case "Kou":
      case "Ei":
        return `${racineBase}ga`;
      case "Dia":
        return `${racineBase}rama`;
      case "Hama":
      case "Mudo":
        return `${racineBase}on`;
      default:
        return `${racineBase}la`;
    }
  }
  
  override getPuissance(): PuissanceType {
    return PuissanceType.MOYEN;
  }
  
  override getCout(): number {
    // Moyen coûte 2x le prix de base
    return this.competence.getCout() * 2;
  }
}
