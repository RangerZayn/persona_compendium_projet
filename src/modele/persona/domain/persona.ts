import { connexion, APIsql } from "../../connexion/connexion.js";

class Persona {
  private _id:string;
  private _nom:string;
  private _arcane:string;
  private _niveau:number;
  private _description:string;
  private _image:string;
  private _force:number;
  private _magic:number;
  private _endurance:number;
  private _agility:number;
  private _luck:number;
  private _dlc:number;
  private _query:string;
  constructor(
    id = "",
    nom = "",
    arcane = "",
    niveau = 0,
    description = "",
    image = "",
    force = 0,
    magic = 0,
    endurance = 0,
    agility = 0,
    luck = 0,
    dlc = 0,
    query = ""
  ) {
    this._id = id;
    this._nom = nom;
    this._arcane = arcane;
    this._niveau = niveau;
    this._description = description;
    this._image = image;
    this._force = force;
    this._magic = magic;
    this._endurance = endurance;
    this._agility = agility;
    this._luck = luck;
    this._dlc = dlc;
    this._query = query;
  }

  get id() { return this._id; }
  get name() { return this._nom; }
  get arcane() { return this._arcane; }
  get niveau() { return this._niveau; }
  get description() { return this._description; }
  get image() { return this._image; }
  get force() { return this._force; }
  get magic() { return this._magic; }
  get endurance() { return this._endurance; }
  get agility() { return this._agility; }
  get luck() { return this._luck; }
  get dlc() { return this._dlc; }
  get query() { return this._query; }

  toArray() {
    return {
      id: this._id,
      name: this._nom,
      arcane: this._arcane,
      niveau: this._niveau,
      description: this._description,
      image: this._image,
      force: this._force,
      magic: this._magic,
      endurance: this._endurance,
      agility: this._agility,
      luck: this._luck,
      dlc: this._dlc,
      query: this._query,
    };
  }
}

class LesPersonas {
  constructor() {}

  async load(result: any[]): Promise<{ [key: string]: Persona }> {
    const personas: { [key: string]: Persona } = {}; // Déclare personas comme un dictionnaire de Persona

    for (let i = 0; i < result.length; i++) {
        const item = result[i];
        const persona = new Persona(
            item.idPersona || "",  
            item.nom || "",  
            item.arcane || "",  
            item.niveau || 0,  
            item.description || "",  
            item.image || "",  
            item.pForce || 0,  
            item.pMagie || 0,  
            item.endurance || 0,  
            item.agilite || 0,  
            item.chance || 0,  
            item.dlc || 0,  
            item.query || ""  
        );
        personas[persona.id] = persona; // TypeScript comprend maintenant que personas est un objet indexé par string
    }

    return personas;
}


  prepare(where = "") {
    let sql = "SELECT idPersona, nom, arcane, niveau, description, image, pForce, pMagie, endurance, agilite, chance, dlc, query FROM persona";
    if (where !== "") {
      sql += " WHERE " + where;
    }
    return sql;
  }

  async all() {
    const result = await APIsql.sqlWeb.SQLloadData(this.prepare(), []);
    return this.load(result);
  }

  async byId(id:string) {
    const result = await APIsql.sqlWeb.SQLloadData(this.prepare("idPersona = ?"), [id]);
    const personas = await this.load(result);
    return Object.values(personas)[0] || new Persona();
  }

  toArray(personas:LesPersonas) {
    return Object.values(personas).map(persona => persona.toArray());
  }
}


async function main(){
  let v=new LesPersonas();
  await v.all()
  console.log(v);
}
main();



export { connexion, Persona, LesPersonas };
