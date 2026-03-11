export class OptionCompetence {
    competence;
    constructor(comp) {
        this.competence = comp;
    }
    getNom() {
        return this.getRacine();
    }
    getType() {
        return this.competence.getType();
    }
    getPuissance() {
        return this.competence.getPuissance();
    }
    getCible() {
        return this.competence.getCible();
    }
    getCout() {
        return this.competence.getCout();
    }
}
//# sourceMappingURL=DecoCompetence.js.map