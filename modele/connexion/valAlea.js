import { createPool } from "https://deno.land/x/mysql2/mod.ts";
import "https://deno.land/std@0.204.0/dotenv/load.ts"; // Charge les variables d'environnement
class DatabaseClient {
    pool;
    constructor() {
        this.pool = createPool({
            host: Deno.env.get("DB_HOST") || "localhost",
            port: Number(Deno.env.get("DB_PORT")) || 3306,
            user: Deno.env.get("DB_USER") || "root",
            password: Deno.env.get("DB_PASSWORD") || "",
            database: Deno.env.get("DB_NAME") || "test",
            connectionLimit: 5,
        });
    }
    async query(sql, params = []) {
        const connection = await this.pool.getConnection();
        try {
            const [rows] = await connection.execute(sql, params);
            return rows;
        }
        finally {
            connection.release();
        }
    }
    async close() {
        await this.pool.end();
        console.log("🔌 Connexion fermée.");
    }
}
// 🔹 Utilisation de la classe
const db = new DatabaseClient();
await db.query("SELECT * FROM personas").then(console.log);
await db.close();
//# sourceMappingURL=valAlea.js.map