import { vueAccueil } from "./persona_accueil.js";
document.addEventListener("DOMContentLoaded", () => {
    const divGrid = document.querySelector(".grid");
    if (divGrid) {
        vueAccueil.init({ divGrid });
    }
    else {
        console.error("Erreur : Élément `.grid` introuvable !");
    }
});
//# sourceMappingURL=accueil.js.map