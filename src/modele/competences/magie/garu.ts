import { CompetenceType, PuissanceType, CibleType } from "../iCompetence.js";
import { BaseCompetence } from "../BaseCompetence.js";

export class Garu extends BaseCompetence {
  constructor() {
    super(CompetenceType.VENT);
    this.puissance = PuissanceType.LEGER;
    this.cible = CibleType.UNIQUE;
  }
  
  getRacine(): string {
    return "Garu";
  }
  
  override getDescription(): string {
    return "Inflige de (puissance) dégâts de vent à (ennemi).";
  }
}
