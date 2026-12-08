import { Router } from "express";
import {
  obtenerProductos,
  obtenerProductoPorId,
} from "../controllers/productos.controller.js";

const router = Router();

router.get("/", obtenerProductos);
router.get("/:id", obtenerProductoPorId);

export default router;