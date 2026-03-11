import { CompetenceType, PuissanceType, CibleType } from "../iCompetence.js";
import { BaseCompetence } from "../BaseCompetence.js";
export class Garu extends BaseCompetence {
    constructor() {
        super(CompetenceType.VENT);
        this.puissance = PuissanceType.LEGER;
        this.cible = CibleType.UNIQUE;
    }
    getRacine() {
        return "Garu";
    }
    getDescription() {
        return "Inflige de (puissance) dégâts de vent à (ennemi).";
    }
}
//# sourceMappingURL=garu.js.map