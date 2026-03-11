import * as APIsql from "./sqlWeb.js"

APIsql.sqlWeb.init("https://devweb.iutmetz.univ-lorraine.fr/~toto3u/ihm/dossier_application/vue/","https://devweb.iutmetz.univ-lorraine.fr/~nitschke5/ihm/IHM_API/")

class Connexion {
	constructor() {
		this.init();
	}
	init():void {
		APIsql.sqlWeb.bdOpen('devbdd.iutmetz.univ-lorraine.fr','3306','deandrad9u_Compendium', 'deandrad9u_appli','32301650', 'utf8');
	}
}
let connexion = new Connexion();

export {connexion, APIsql}