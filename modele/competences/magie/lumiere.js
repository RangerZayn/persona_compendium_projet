import { CompetenceType, PuissanceType, CibleType } from "../iCompetence.js";
import { BaseCompetence } from "../BaseCompetence.js";
export class Kou extends BaseCompetence {
    constructor() {
        super(CompetenceType.LUMIERE);
        this.puissance = PuissanceType.LEGER;
        this.cible = CibleType.UNIQUE;
    }
    getRacine() {
        return "Kou";
    }
    getDescription() {
        return "Inflige de (puissance) dégâts bénis à (ennemi).";
    }
}
//# sourceMappingURL=lumiere.js.map