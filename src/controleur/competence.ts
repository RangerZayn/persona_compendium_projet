// Assuming you have the classes imported correctly (from the original TypeScript code you provided)
import { vueCompetence} from "./competence_edit.js";
// Get the necessary DOM elements
vueCompetence.init({
    radioUnique: document.getElementById('radio-unique') as HTMLInputElement,
    radioMultiple: document.getElementById('radio-multiple') as HTMLInputElement,
    listeSkillType: document.getElementById('skill-type') as HTMLSelectElement,
    listeSkillPower: document.getElementById('skill-power') as HTMLSelectElement,
    btnValider: document.querySelector('button[type="submit"]') as HTMLInputElement,
    divResultat: document.getElementById('skill-result') as HTMLDivElement,
})
