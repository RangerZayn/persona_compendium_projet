import { CompetenceType, PuissanceType, CibleType } from "../iCompetence.js";
import { BaseCompetence } from "../BaseCompetence.js";

export class Bufu extends BaseCompetence {
  constructor() {
    super(CompetenceType.GLACE);
    this.puissance = PuissanceType.LEGER;
    this.cible = CibleType.UNIQUE;
  }
  
  getRacine(): string {
    return "Bufu";
  }
  
  override getDescription(): string {
    return "Inflige de (puissance) dégâts de glace à (ennemi).";
  }
}
