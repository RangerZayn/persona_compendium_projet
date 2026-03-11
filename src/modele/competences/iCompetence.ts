export enum CompetenceType {
    FEU = "feu",
    GLACE = "glace",
    FOUDRE = "foudre",
    VENT = "vent",
    LUMIERE = "lumiere",
    TENEBRES = "tenebres",
    SOIN = "soin",
  }
  
  export enum PuissanceType {
    LEGER = "leger",
    MOYEN = "moyen",
    FORT = "fort",
  }
  
  export enum CibleType {
    UNIQUE = "unique",
    MULTIPLE = "multiple",
  }
  
  export interface Competence {
    getNom(): string;
    getDescription(): string;
    getRacine(): string;
    getType(): CompetenceType;
    getPuissance(): PuissanceType;
    getCible(): CibleType;
    getCout(): number;
    //getIconePath(): string;
  }
  