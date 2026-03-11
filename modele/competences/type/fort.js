import { OptionCompetence } from "../DecoCompetence.js";
import { PuissanceType } from "../iCompetence.js";
export class Fort extends OptionCompetence {
    constructor(competence) {
        super(competence);
    }
    getDescription() {
        return this.competence.getDescription().replace(/(faibles|moyens)/, "lourds");
    }
    getRacine() {
        const racineBase = this.competence.getRacine();
        switch (racineBase) {
            case "Kou":
            case "Ei":
                return `${racineBase}gaon`;
            case "Dia":
                return `${racineBase}rahan`;
            case "Hama":
            case "Mudo":
                return `${racineBase}on`;
            default:
                return `${racineBase}dyne`;
        }
    }
    getPuissance() {
        return PuissanceType.FORT;
    }
    getCout() {
        // Fort coûte 3x le prix de base
        return this.competence.getCout() * 3;
    }
}
//# sourceMappingURL=fort.js.map