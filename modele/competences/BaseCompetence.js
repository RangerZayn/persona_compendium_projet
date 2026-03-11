import { PuissanceType, CibleType } from "./iCompetence.js";
export class BaseCompetence {
    type;
    puissance = PuissanceType.LEGER;
    cible = CibleType.UNIQUE;
    cout = 4;
    constructor(type) {
        this.type = type;
    }
    getNom() {
        return this.getRacine();
    }
    getDescription() {
        const puissanceText = this.puissance === PuissanceType.LEGER ? "faibles" :
            this.puissance === PuissanceType.MOYEN ? "moyens" : "lourds";
        const cibleText = this.cible === CibleType.UNIQUE ? "un ennemi" : "tous les ennemis";
        return `Inflige de ${puissanceText} dégâts de ${this.getType()} à ${cibleText}.`;
    }
    getType() {
        return this.type;
    }
    getPuissance() {
        return this.puissance;
    }
    getCible() {
        return this.cible;
    }
    getCout() {
        const coutBase = 4;
        const multiplierPuissance = this.puissance === PuissanceType.LEGER ? 1 :
            this.puissance === PuissanceType.MOYEN ? 2 : 3;
        const multiplierCible = this.cible === CibleType.UNIQUE ? 1 : 2.5;
        return Math.floor(coutBase * multiplierPuissance * multiplierCible);
    }
}
//# sourceMappingURL=BaseCompetence.js.map