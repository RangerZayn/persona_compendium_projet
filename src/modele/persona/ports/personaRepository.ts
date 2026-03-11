import { Persona } from "../domain/persona.js";
import { CompendiumService } from "../domain/compendium.js";
import { connexion, APIsql } from "../../connexion/connexion.js";


// Fonction pour récupérer toutes les personas depuis la base de données
async function getAllPersonasFromDB(): Promise<any> {
  try {
    const sql = "SELECT idPersona as idPersona,nom as nom,arcane as arcane, niveau as niveau, description as description ,image as image ,pForce as pForce,endurance as endurance, agilite as agilite,chance as chance,dlc as dlc,query FROM personaELECT idPersona,nom,arcane,niveau,description,image,pForce,endurance,agilite,chance,dlc,query FROM persona"; // Exemple de requête SQL
    const result = await APIsql.sqlWeb.SQLloadData(sql, []);
    console.log(result);
    console.log("Fetched personas from database:", result);
      return result.map((row: any) => ({
        idPersona: row.idPersona,  // Correction ici
        nom: row.nom,
        arcane: row.arcane,
        niveau: row.niveau,
        description: row.description,
        image: row.image,
        force: row.pForce, // Vérifier si c'est bien la colonne correcte
        endurance: row.endurance,
        agilite: row.agilite,
        chance: row.chance,
        dlc: row.dlc,
        query: row.query,
    }));
  } catch (error) {
    console.error("Error fetching personas from database:", error);
    return [];
  }
}

// Fonction principale
async function main() {
  try {
    // Récupérer les personas depuis la base de données
    const personas = await getAllPersonasFromDB();

    console.log("Data insertion completed successfully!");
  } catch (error) {
    console.error("Error in main function:", error);
  }
}

main();
