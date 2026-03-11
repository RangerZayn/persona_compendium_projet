import { OptionCompetence } from "../DecoCompetence.js";
import { PuissanceType } from "../iCompetence.js";
export class Faible extends OptionCompetence {
    constructor(competence) {
        super(competence);
    }
    getDescription() {
        return this.competence.getDescription().replace("(puissance)", "faible");
    }
    getRacine() {
        return this.competence.getRacine();
    }
    getPuissance() {
        return PuissanceType.MOYEN;
    }
    getCout() {
        // Moyen coûte 2x le prix de base
        return this.competence.getCout() * 2;
    }
}
//# sourceMappingURL=faible.js.map