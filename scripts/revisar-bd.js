require("dotenv").config();
const mysql = require("mysql2/promise");

async function main() {
  console.log({
    DB_HOST: process.env.DB_HOST,
    DB_PORT: process.env.DB_PORT,
    DB_NAME: process.env.DB_NAME,
    CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME,
  });

  const pool = await mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });

  const [rows] = await pool.query("SELECT id, nombre, imagen FROM productos");
  console.log(rows);
  await pool.end();
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});