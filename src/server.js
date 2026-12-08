import "dotenv/config";
import app from "./app.js";
import pool from "./config/db.js";

const PORT = Number(process.env.PORT || 3000);

async function startServer() {
  try {
    await pool.query("SELECT 1");

    app.listen(PORT, () => {
      console.log("========================================");
      console.log("Renueva tu esencia API");
      console.log(`Servidor: http://localhost:${PORT}`);
      console.log("Base de datos: conectada");
      console.log("========================================");
    });
  } catch (error) {
    console.error("No fue posible iniciar Renueva tu esencia API.");
    console.error(error.message);
    process.exit(1);
  }
}

startServer();