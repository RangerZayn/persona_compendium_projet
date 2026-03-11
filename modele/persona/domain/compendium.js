export class CompendiumService {
    _personas = [];
    repository;
    constructor(repository) {
        this.repository = repository;
    }
    async loadPersonas() {
        let personas = await this.repository.getAllPersonas();
        if (personas.length === 0) {
            console.warn("No personas retrieved.");
            return;
        }
        this._personas = personas.slice(0, 30); // On récupère seulement les 30 premières
        console.log(`✅ ${this._personas.length} personas récupérées.`);
    }
    get personas() {
        return this._personas;
    }
}
//# sourceMappingURL=compendium.js.map