import { CompetenceType, PuissanceType, CibleType } from "../iCompetence.js";
import { BaseCompetence } from "../BaseCompetence.js";
export class Ei extends BaseCompetence {
    constructor() {
        super(CompetenceType.TENEBRES);
        this.puissance = PuissanceType.LEGER;
        this.cible = CibleType.UNIQUE;
    }
    getRacine() {
        return "Ei";
    }
    getDescription() {
        return "Inflige de (puissance) dégâts maudits à (ennemi).";
    }
}
//# sourceMappingURL=ombre.js.map