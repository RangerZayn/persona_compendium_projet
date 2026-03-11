import { OptionCompetence } from "../DecoCompetence.js";
import { PuissanceType } from "../iCompetence.js";
export class Moyen extends OptionCompetence {
    constructor(competence) {
        super(competence);
    }
    getDescription() {
        return this.competence.getDescription().replace("(puissance)", "moyens");
    }
    getRacine() {
        const racineBase = this.competence.getRacine();
        switch (racineBase) {
            case "Agi":
                return `${racineBase}lao`;
            case "Zio":
                return `${racineBase}nga`;
            case "Kou":
            case "Ei":
                return `${racineBase}ga`;
            case "Dia":
                return `${racineBase}rama`;
            case "Hama":
            case "Mudo":
                return `${racineBase}on`;
            default:
                return `${racineBase}la`;
        }
    }
    getPuissance() {
        return PuissanceType.MOYEN;
    }
    getCout() {
        // Moyen coûte 2x le prix de base
        return this.competence.getCout() * 2;
    }
}
//# sourceMappingURL=moyen.class.js.map