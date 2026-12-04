require("dotenv").config();
const fs = require("fs");
const path = require("path");
const mysql = require("mysql2/promise");
const subirImagen = require("../utils/subirImagen");

async function ejecutar() {
  const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    allowPublicKeyRetrieval: true,
    ssl: { rejectUnauthorized: false },
    waitForConnections: true,
    connectionLimit: 5,
  });

  const carpetaUploads = path.join(__dirname, "..", "uploads");
  const [productos] = await pool.query("SELECT id, nombre, imagen FROM productos");
  console.log("Productos encontrados en railway:", productos.length);

  for (const prod of productos) {
    console.log("Revisando:", prod.id, prod.nombre, "| imagen:", prod.imagen);
    if (!prod.imagen) continue;

    const rutaArchivo = path.join(carpetaUploads, path.basename(prod.imagen));
    if (!fs.existsSync(rutaArchivo)) {
      console.log("No existe en uploads:", rutaArchivo);
      continue;
    }

    const buffer = fs.readFileSync(rutaArchivo);
    const resultado = await subirImagen(buffer);

    await pool.query(
      "UPDATE productos SET imagen = ?, imagen_url = ?, imagen_public_id = ? WHERE id = ?",
      [resultado.secure_url, resultado.secure_url, resultado.public_id, prod.id]
    );
    console.log("Actualizado ID", prod.id, "->", resultado.secure_url);
  }

  await pool.end();
}

ejecutar().catch((err) => {
  console.error("Error en migración:", err);
  process.exit(1);
});