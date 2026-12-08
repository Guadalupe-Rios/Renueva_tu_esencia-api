import "dotenv/config";
import express from "express";
import cors from "cors";
import pool from "./config/db.js";
import productosRouter from "./routes/productos.routes.js";

const app = express();

app.disable("x-powered-by");

app.use(
  cors({
    origin: process.env.FRONTEND_ORIGIN || "http://localhost:5173",
  })
);

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    name: "Renueva tu esencia API",
    status: "online",
  });
});

app.get("/api/health", async (req, res, next) => {
  try {
    const result = await pool.query("SELECT NOW() AS database_time");
    res.json({
      status: "ok",
      app: "Renueva tu esencia API",
      database: "connected",
      database_time: result.rows[0].database_time,
    });
  } catch (error) {
    next(error);
  }
});

app.use("/api/productos", productosRouter);

app.use((req, res) => {
  res.status(404).json({
    message: "Endpoint no encontrado.",
  });
});

app.use((error, req, res, next) => {
  console.error("API ERROR:", error.message);
  res.status(500).json({
    message: "Ocurrió un error interno en el servidor.",
  });
});

export default app;