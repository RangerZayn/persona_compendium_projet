import { CompetenceType, PuissanceType, CibleType } from "../iCompetence.js";
import { BaseCompetence } from "../BaseCompetence.js";
export class Zio extends BaseCompetence {
    constructor() {
        super(CompetenceType.FOUDRE);
        this.puissance = PuissanceType.LEGER;
        this.cible = CibleType.UNIQUE;
    }
    getRacine() {
        return "Zio";
    }
    getDescription() {
        return "Inflige de (puissance) dégâts électriques à (ennemi).";
    }
}
//# sourceMappingURL=zio.js.map