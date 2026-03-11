export class Persona {
    _id;
    _name;
    _arcana;
    _level;
    _description;
    _image;
    _strength;
    _magic;
    _endurance;
    _agility;
    _luck;
    _weak;
    _resists;
    _reflects;
    _absorbs;
    _nullifies;
    _dlc;
    _query;
    constructor(id, name, arcana, level, description, image, strength, magic, endurance, agility, luck, weak, resists, reflects, absorbs, nullifies, query) {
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
    get id() {
        return this._id;
    }
    get name() {
        return this._name;
    }
    get arcana() {
        return this._arcana;
    }
    get level() {
        return this._level;
    }
    get description() {
        return this._description;
    }
    get image() {
        return this._image;
    }
    get strength() {
        return this._strength;
    }
    get magic() {
        return this._magic;
    }
    get endurance() {
        return this._endurance;
    }
    get agility() {
        return this._agility;
    }
    get luck() {
        return this._luck;
    }
    get weak() {
        return this._weak;
    }
    get resists() {
        return this._resists;
    }
    get reflects() {
        return this._reflects;
    }
    get absorbs() {
        return this._absorbs;
    }
    get nullifies() {
        return this._nullifies;
    }
    get dlc() {
        return this._dlc;
    }
    get query() {
        return this._query;
    }
    // Setters
    set id(value) {
        this._id = value;
    }
    set name(value) {
        this._name = value;
    }
    set arcana(value) {
        this._arcana = value;
    }
    set level(value) {
        this._level = value;
    }
    set description(value) {
        this._description = value;
    }
    set image(value) {
        this._image = value;
    }
    set strength(value) {
        this._strength = value;
    }
    set magic(value) {
        this._magic = value;
    }
    set endurance(value) {
        this._endurance = value;
    }
    set agility(value) {
        this._agility = value;
    }
    set luck(value) {
        this._luck = value;
    }
    set weak(value) {
        this._weak = value;
    }
    set resists(value) {
        this._resists = value;
    }
    set reflects(value) {
        this._reflects = value;
    }
    set absorbs(value) {
        this._absorbs = value;
    }
    set nullifies(value) {
        this._nullifies = value;
    }
    set query(value) {
        this._query = value;
    }
}
//# sourceMappingURL=persona.js.map