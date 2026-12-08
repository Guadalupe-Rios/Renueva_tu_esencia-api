import pool from "../config/db.js";

export async function obtenerProductos(req, res, next) {
  try {
    const { marca } = req.query;

    if (marca) {
      const result = await pool.query(
        "SELECT * FROM productos WHERE LOWER(marca) = LOWER($1) ORDER BY id ASC",
        [marca]
      );
      return res.json(result.rows);
    }

    const result = await pool.query("SELECT * FROM productos ORDER BY id ASC");
    return res.json(result.rows);
  } catch (error) {
    next(error);
  }
}

export async function obtenerProductoPorId(req, res, next) {
  try {
    const { id } = req.params;
    const result = await pool.query(
      "SELECT * FROM productos WHERE id = $1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Producto no encontrado.",
      });
    }

    return res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
}