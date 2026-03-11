import { CompetenceType, PuissanceType, CibleType } from "../iCompetence.js";
import { BaseCompetence } from "../BaseCompetence.js";

export class Dia extends BaseCompetence {
  constructor() {
    super(CompetenceType.SOIN);
    this.puissance = PuissanceType.LEGER;
    this.cible = CibleType.UNIQUE;
  }
  
  getRacine(): string {
    return "Dia";
  }
  
  override getDescription(): string {
    return "Restaure légèrement des PV à un allié.";
  }
}
