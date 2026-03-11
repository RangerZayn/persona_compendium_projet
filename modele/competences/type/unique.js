import { OptionCompetence } from "../DecoCompetence.js";
import { CibleType } from "../iCompetence.js";
export class Unique extends OptionCompetence {
    constructor(competence) {
        super(competence);
    }
    getDescription() {
        return this.competence.getDescription().replace("(ennemi)", "un ennemi");
    }
    getRacine() {
        const racineBase = this.competence.getRacine();
        // Préfixe "Ma" pour les attaques de zone
        if (!racineBase.startsWith("")) {
            return `${racineBase.toLowerCase()}`;
        }
        return racineBase;
    }
    getCible() {
        return CibleType.MULTIPLE;
    }
    getCout() {
        // Zone coûte 2.5x le prix de base
        return Math.floor(this.competence.getCout() * 2.5);
    }
}
//# sourceMappingURL=unique.js.map