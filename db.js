//db.js
import dotenv from 'dotenv';
import mysql from "mysql2/promise";

dotenv.config({ quiet: true });
const pool = mysql.createPool({
  host: process.env.SERVER,
  user: process.env.USER,
  password: process.env.PASSWORD,
  database: process.env.DATABASE,
  port: process.env.PORT,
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