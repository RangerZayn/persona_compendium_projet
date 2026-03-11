export class Persona {
    private _id: string;
    private _name: string;
    private _arcana: string;
    private _level: number;
    private _description: string;
    private _image: string;
  
    private _strength: number;
    private _magic: number;
    private _endurance: number;
    private _agility: number;
    private _luck: number;
  
    private _weak: string[];
    private _resists: string[];
    private _reflects: string[];
    private _absorbs: string[];
    private _nullifies: string[];
  
    private _dlc: number;
    private _query: string;
  
    constructor(
      id: string,
      name: string,
      arcana: string,
      level: number,
      description: string,
      image: string,
      strength: number,
      magic: number,
      endurance: number,
      agility: number,
      luck: number,
      weak: string[],
      resists: string[],
      reflects: string[],
      absorbs: string[],
      nullifies: string[],
      query: string
    ) {
      this._id = id;
      this._name = name;
      this._arcana = arcana;
      this._level = level;
      this._description = description;
      this._image = image;
  
      this._strength = strength;
      this._magic = magic;
      this._endurance = endurance;
      this._agility = agility;
      this._luck = luck;
  
      this._weak = weak;
      this._resists = resists;
      this._reflects = reflects;
      this._absorbs = absorbs;
      this._nullifies = nullifies;
      
      this._query = query;
    }
  
    // Getters
    get id(): string {
      return this._id;
    }
  
    get name(): string {
      return this._name;
    }
  
    get arcana(): string {
      return this._arcana;
    }
  
    get level(): number {
      return this._level;
    }
  
    get description(): string {
      return this._description;
    }
  
    get image(): string {
      return this._image;
    }
  
    get strength(): number {
      return this._strength;
    }
  
    get magic(): number {
      return this._magic;
    }
  
    get endurance(): number {
      return this._endurance;
    }
  
    get agility(): number {
      return this._agility;
    }
  
    get luck(): number {
      return this._luck;
    }
  
    get weak(): string[] {
      return this._weak;
    }
  
    get resists(): string[] {
      return this._resists;
    }
  
    get reflects(): string[] {
      return this._reflects;
    }
  
    get absorbs(): string[] {
      return this._absorbs;
    }
  
    get nullifies(): string[] {
      return this._nullifies;
    }
  
    get dlc(): number {
      return this._dlc;
    }
  
    get query(): string {
      return this._query;
    }
  
    // Setters
    set id(value: string) {
      this._id = value;
    }
  
    set name(value: string) {
      this._name = value;
    }
  
    set arcana(value: string) {
      this._arcana = value;
    }
  
    set level(value: number) {
      this._level = value;
    }
  
    set description(value: string) {
      this._description = value;
    }
  
    set image(value: string) {
      this._image = value;
    }
  
    set strength(value: number) {
      this._strength = value;
    }
  
    set magic(value: number) {
      this._magic = value;
    }
  
    set endurance(value: number) {
      this._endurance = value;
    }
  
    set agility(value: number) {
      this._agility = value;
    }
  
    set luck(value: number) {
      this._luck = value;
    }
  
    set weak(value: string[]) {
      this._weak = value;
    }
  
    set resists(value: string[]) {
      this._resists = value;
    }
  
    set reflects(value: string[]) {
      this._reflects = value;
    }
  
    set absorbs(value: string[]) {
      this._absorbs = value;
    }
  
    set nullifies(value: string[]) {
      this._nullifies = value;
    }
  
    set query(value: string) {
      this._query = value;
    }
  }
  