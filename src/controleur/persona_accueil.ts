import { CompendiumService } from "../modele/persona/domain/compendium.js";
import { PersonaAPIRepository } from "../modele/persona/personaRepository.js";

export type TAccueil = {
    divGrid: HTMLDivElement;
};

class VueAccueil {
    private _form!: TAccueil;

    init(form: TAccueil): void {
        this._form = form;
        this.loadPersonas();
    }

    get form(): TAccueil {
        return this._form;
    }

    async loadPersonas(): Promise<void> {
        if (!this.form.divGrid) {
            console.error("Erreur : `divGrid` non défini !");
            return;
        }

        // Affichage du message de chargement
        this.form.divGrid.innerHTML = "<p>Chargement des personas...</p>";

        try {
            let personasRepo = new PersonaAPIRepository();
            let compendium = new CompendiumService(personasRepo);

            await compendium.loadPersonas();
            console.log(compendium.personas);

            // Vérification s'il y a des personas à afficher
            if (compendium.personas.length === 0) {
                this.form.divGrid.innerHTML = "<p>Aucun persona disponible.</p>";
                return;
            }

            // Nettoyage du divGrid avant d'afficher les personas
            this.form.divGrid.innerHTML = "";
            this.form.divGrid.classList.add("persona-container"); // Ajout d’une classe pour le style

            compendium.personas.forEach(persona => {
                let div = document.createElement("div");
                let img = document.createElement("img");
                let link = document.createElement("a");

                img.src = persona.image || "default.jpg"; // Ajout d'une image par défaut en cas de problème
                img.alt = persona.name;
                img.classList.add("persona");

                link.href = `./pages/persona_desc.html?id=${persona.id}`; // Passage de l'ID dans l'URL
                link.appendChild(img);

                div.appendChild(link);
                this.form.divGrid.appendChild(div);
            });

        } catch (error) {
            console.error("Erreur lors du chargement des personas :", error);
            this.form.divGrid.innerHTML = "<p>Erreur lors du chargement des personas.</p>";
        }
    }
}

const vueAccueil = new VueAccueil();
console.log(vueAccueil);
export { vueAccueil };
