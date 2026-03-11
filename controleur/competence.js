// Assuming you have the classes imported correctly (from the original TypeScript code you provided)
import { vueCompetence } from "./competence_edit.js";
// Get the necessary DOM elements
vueCompetence.init({
    radioUnique: document.getElementById('radio-unique'),
    radioMultiple: document.getElementById('radio-multiple'),
    listeSkillType: document.getElementById('skill-type'),
    listeSkillPower: document.getElementById('skill-power'),
    btnValider: document.querySelector('button[type="submit"]'),
    divResultat: document.getElementById('skill-result'),
});
//# sourceMappingURL=competence.js.map