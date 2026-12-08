# Renueva tu esencia API

API REST desarrollada con Node.js, Express y PostgreSQL (Supabase) para gestionar el catálogo de productos de la tienda **Renueva tu esencia**.

## Endpoints disponibles
- `GET /` — Estado general de la API
- `GET /api/health` — Verificación de conexión con la base de datos
- `GET /api/productos` — Listado completo de productos (permite filtrar por `?marca=`)
- `GET /api/productos/:id` — Detalle de un producto por ID