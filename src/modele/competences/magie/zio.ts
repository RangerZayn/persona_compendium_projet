import { CompetenceType, PuissanceType, CibleType } from "../iCompetence.js";
import { BaseCompetence } from "../BaseCompetence.js";
export class Zio extends BaseCompetence {
  constructor() {
    super(CompetenceType.FOUDRE);
    this.puissance = PuissanceType.LEGER;
    this.cible = CibleType.UNIQUE;
  }
  
  getRacine(): string {
    return "Zio";
  }
  
  override getDescription(): string {
    return "Inflige de (puissance) dégâts électriques à (ennemi).";
  }
}
