import { Zone } from "../modele/competences/type/zone.js";
import { Unique } from "../modele/competences/type/unique.js";
// Import des compétences
import { Agi } from "../modele/competences/magie/agi.js";
import { Bufu } from "../modele/competences/magie/bufu.js";
import { Garu } from "../modele/competences/magie/garu.js";
import { Kou } from "../modele/competences/magie/lumiere.js";
import { Ei } from "../modele/competences/magie/ombre.js";
import { Dia } from "../modele/competences/magie/soin.js";
import { Zio } from "../modele/competences/magie/zio.js";

// Import des puissances
import { Fort } from "../modele/competences/type/fort.js";
import { Moyen } from "../modele/competences/type/moyen.class.js";
import { Faible } from "../modele/competences/type/faible.js";


import { OptionCompetence } from "../modele/competences/DecoCompetence.js";

export type TCompetence = {
    radioUnique: HTMLInputElement;
    radioMultiple: HTMLInputElement;
    listeSkillType: HTMLSelectElement;
    listeSkillPower: HTMLSelectElement;
    btnValider: HTMLInputElement;
    divResultat: HTMLDivElement;
};

class VueCompetence {
    private _form!: TCompetence;

    init(form: TCompetence): void {
        this._form = form;
        this._form.listeSkillType.value = "feu";

        // Ajouter les écouteurs d'événements
        this._form.btnValider.addEventListener("click", (event) => this.validerCompetence(event));
    }

    get form(): TCompetence {
        return this._form;
    }

    changeTypeCible() {
        let competence = this.changeTypeValue();
        let cible;

        if (this.form.radioUnique.checked) {
            cible = new Unique(competence);
        } else {
            cible = new Zone(competence);
        }

        return cible;
    }

    changeTypeValue() {

        switch (this.form.listeSkillType.value) {
            case "feu":
                return new Agi();
                break;
            case "glace":
                return new Bufu();
                break;
            case "foudre":
                return new Zio();
                break;
            case "vent":
                return new Garu();
                break;
            case "lumiere":
                return new Kou();
                break;
            case "tenebre":
                return new Ei();
                break;
            case "soin":
                return new Dia();
                break;
            default:
                throw new Error("Le type n'est pas sélectionné");
        }
    }

    changePuissance(competence:OptionCompetence) {

        switch (this.form.listeSkillPower.value) {
            case "leger":
                return new Faible(competence);
            case "moyen":
                return new Moyen(competence);
            case "lourd":
                return new Fort(competence);
            default:
                throw new Error("La puissance n'est pas sélectionnée");
        }
    }

    validerCompetence(event: Event): void {

        event.preventDefault(); // Empêcher le rechargement du formulaire
        const competence=this.changeTypeValue();
        console.log(competence);
        console.log("Formulaire envoyé");

        // Récupérer les valeurs sélectionnées

        if (!this.form || !this.form.radioUnique) {
            throw new Error("Le formulaire ou l'élément radioUnique est introuvable.");
        }
        
        const cible = this.form.radioUnique.checked ? new Unique(competence) : new Zone(competence);

        try {
            
            console.log("test");
            const competenceWithPower = this.changePuissance(cible);
            console.log(competenceWithPower)

            //Affichage des résultats
            this.form.divResultat.innerHTML = `
            <h2>${competenceWithPower.getRacine()}</h2>
                <p><strong</strong> ${competenceWithPower.getDescription()}</p>
            `;
        } catch (error) {
            console.error("Erreur lors de la validation :", error);;
        }
    }
}

const vueCompetence = new VueCompetence();
export { vueCompetence };
