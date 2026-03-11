import { OptionCompetence } from "../DecoCompetence.js";
import { CibleType } from "../iCompetence.js";
import { Competence } from "../iCompetence.js";

export class Zone extends OptionCompetence {
  constructor(competence: Competence) {
    super(competence);
  }
  
  getDescription(): string {
    return this.competence.getDescription().replace("(ennemi)", "tous les ennemis");
  }
  
  getRacine(): string {
    const racineBase = this.competence.getRacine();
    
    // Préfixe "Ma" pour les attaques de zone
    if (!racineBase.startsWith("Ma")) {
      return `Ma${racineBase.toLowerCase()}`;
    }
    return racineBase;
  }
  
  override getCible(): CibleType {
    return CibleType.MULTIPLE;
  }
  
  override getCout(): number {
    // Zone coûte 2.5x le prix de base
    return Math.floor(this.competence.getCout() * 2.5);
  }
}
