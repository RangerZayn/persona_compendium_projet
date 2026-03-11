export class Persona{
    private _nom:string;
    private _arcana:string;
    private _nivau:Number;
    private _description: string;
    private _image:string;
    private _strength:Number;
    private _endurance:Number;
    private _magic:Number;
    private _agility:Number;
    private _luck:Number;

}


async function fetchPersonas(): Promise<any[]> {
    const url = "https://persona-compendium.onrender.com/personas/";
    let personas: any[] = [];
    
    try {
        const response = await fetch(url, {
            method: "GET",
            headers: {
                "Accept": "application/json"
            }
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        const data = await response.json();
        personas = data.slice(0, 30); // Stocker les 30 premiers éléments dans la variable
    } catch (error) {
        console.error("Erreur lors de la récupération des données:", error);
    }
    return personas
}

async function fetchPersonasByName(nom:string): Promise<any[]> {
    const url = "https://persona-compendium.onrender.com/personas/"+nom.toLowerCase().trim().replaceAll(" ","-");
    let personas: any[] = [];
    
    try {
        const response = await fetch(url, {
            method: "GET",
            headers: {
                "Accept": "application/json"
            }
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        const data = await response.json();
        personas = data
        console.log(data);
    } catch (error) {
        console.error("Erreur lors de la récupération des données:", error);
    }
    return personas
}


fetchPersonasByName("Orpheus")