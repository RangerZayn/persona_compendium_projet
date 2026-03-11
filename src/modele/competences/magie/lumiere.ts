import { CompetenceType, PuissanceType, CibleType } from "../iCompetence.js";
import { BaseCompetence } from "../BaseCompetence.js";
export class Kou extends BaseCompetence {
  constructor() {
    super(CompetenceType.LUMIERE);
    this.puissance = PuissanceType.LEGER;
    this.cible = CibleType.UNIQUE;
  }
  
  getRacine(): string {
    return "Kou";
  }
  
  override getDescription(): string {
    return "Inflige de (puissance) dégâts bénis à (ennemi).";
  }
}
