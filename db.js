//db.js
import dotenv from 'dotenv';
import mysql from "mysql2/promise";

dotenv.config({ quiet: true });
const pool = mysql.createPool({
  host: process.env.DB_SERVER,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  port: process.env.DB_PORT,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
})

export async function getPool() {
  try {
    await pool.query("SELECT 1");
    // console.log("Connected");
    return pool;
  } catch (err) {
    console.error("❌ Connection failed:", err.code, err.message);
    throw err;
  }
}

export default pool; 