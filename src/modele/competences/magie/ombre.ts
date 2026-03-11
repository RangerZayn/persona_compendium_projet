import { CompetenceType, PuissanceType, CibleType } from "../iCompetence.js";
import { BaseCompetence } from "../BaseCompetence.js";

export class Ei extends BaseCompetence {
  constructor() {
    super(CompetenceType.TENEBRES);
    this.puissance = PuissanceType.LEGER;
    this.cible = CibleType.UNIQUE;
  }
  
  getRacine(): string {
    return "Ei";
  }
  
  override getDescription(): string {
    return "Inflige de (puissance) dégâts maudits à (ennemi).";
  }
}
