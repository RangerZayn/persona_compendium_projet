import { Competence, CompetenceType, PuissanceType, CibleType } from "./iCompetence.js";

export abstract class BaseCompetence implements Competence {
  protected type: CompetenceType;
  protected puissance: PuissanceType = PuissanceType.LEGER;
  protected cible: CibleType = CibleType.UNIQUE;
  protected cout: number = 4;
  
  constructor(type: CompetenceType) {
    this.type = type;
  }
  
  abstract getRacine(): string;
  
  getNom(): string {
    return this.getRacine();
  }
  
  getDescription(): string {
    const puissanceText = this.puissance === PuissanceType.LEGER ? "faibles" : 
                         this.puissance === PuissanceType.MOYEN ? "moyens" : "lourds";
    const cibleText = this.cible === CibleType.UNIQUE ? "un ennemi" : "tous les ennemis";
    
    return `Inflige de ${puissanceText} dégâts de ${this.getType()} à ${cibleText}.`;
  }
  
  getType(): CompetenceType {
    return this.type;
  }
  
  getPuissance(): PuissanceType {
    return this.puissance;
  }
  
  getCible(): CibleType {
    return this.cible;
  }
  
  getCout(): number {
    const coutBase = 4;
    const multiplierPuissance = this.puissance === PuissanceType.LEGER ? 1 : 
                               this.puissance === PuissanceType.MOYEN ? 2 : 3;
    const multiplierCible = this.cible === CibleType.UNIQUE ? 1 : 2.5;
    
    return Math.floor(coutBase * multiplierPuissance * multiplierCible);
  }
  
  /*getIconePath(): string {
    return `../assets/icons/${this.getType()}_${this.getPuissance()}_${this.getCible()}.png`;
  }*/
}
