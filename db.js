import "dotenv/config";
import { Sequelize } from "sequelize";

// Crear la conexión a Neon usando la URL completa del .env
export const sequelize = new Sequelize(process.env.DB_URL, {
    dialect: "postgres",
    logging: false,  // evita spam en consol
    
    // Neon requiere SSL siempre
    dialectOptions: {
        ssl: {
            require: true,
            rejectUnauthorized: false
        }
    }
});

// Probar conexión
try {
    await sequelize.authenticate();
    console.log("✅ Conexión a Neon establecida correctamente.");
} catch (error) {
    console.error("❌ Error conectando a Neon:", error);
}
