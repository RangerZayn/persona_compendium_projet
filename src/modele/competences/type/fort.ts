import { OptionCompetence } from "../DecoCompetence.js";
import { PuissanceType } from "../iCompetence.js";
import { Competence } from "../iCompetence.js";

export class Fort extends OptionCompetence {
  constructor(competence: Competence) {
    super(competence);
  }
  
  getDescription(): string {
    return this.competence.getDescription().replace(/(faibles|moyens)/, "lourds");
  }
  
  getRacine(): string {
    const racineBase = this.competence.getRacine();
    
    switch (racineBase) {
      case "Kou":
      case "Ei":
        return `${racineBase}gaon`;
      case "Dia":
        return `${racineBase}rahan`;
      case "Hama":
      case "Mudo":
        return `${racineBase}on`;
      default:
        return `${racineBase}dyne`;
    }
  }
  
  override getPuissance(): PuissanceType {
    return PuissanceType.FORT;
  }
  
  override getCout(): number {
    // Fort coûte 3x le prix de base
    return this.competence.getCout() * 3;
  }
}
