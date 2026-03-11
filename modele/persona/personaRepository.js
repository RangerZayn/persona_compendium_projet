export class PersonaAPIRepository {
    API_URL = "https://persona-compendium.onrender.com/personas/";
    async getAllPersonas() {
        try {
            const response = await fetch(this.API_URL);
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            const data = await response.json();
            return data;
        }
        catch (error) {
            console.error("Error fetching personas:", error);
            return [];
        }
    }
}
//# sourceMappingURL=personaRepository.js.map