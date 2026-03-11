import { CompetenceType, PuissanceType, CibleType } from "../iCompetence.js";
import { BaseCompetence } from "../BaseCompetence.js";

export class Agi extends BaseCompetence {
  constructor() {
    super(CompetenceType.FEU);
    this.puissance = PuissanceType.LEGER;
    this.cible = CibleType.UNIQUE;
  }
  
  getRacine(): string {
    return "Agi";
  }
  
  override getDescription(): string {
    return "Inflige de (puissance) dégâts de feu à (ennemi).";
  }
}
