import { Competence, CompetenceType, PuissanceType, CibleType } from "./iCompetence.js";

export abstract class OptionCompetence implements Competence {
  protected competence: Competence;

  public constructor(comp: Competence) {
    this.competence = comp;
  }

  abstract getDescription(): string;
  abstract getRacine(): string;
  
  getNom(): string {
    return this.getRacine();
  }
  
  getType(): CompetenceType {
    return this.competence.getType();
  }
  
  getPuissance(): PuissanceType {
    return this.competence.getPuissance();
  }
  
  getCible(): CibleType {
    return this.competence.getCible();
  }
  
  getCout(): number {
    return this.competence.getCout();
  }
  
  /*getIconePath(): string {
    return `../assets/icons/${this.getType()}_${this.getPuissance()}_${this.getCible()}.png`;
  }*/
}
