//db_test_con.js
import pool from "./db.js";
(async () => {
  try {
    console.log("Testing MariaDB Connection...");

    const conn = await pool.getConnection();
    console.log("MariaDB Connected Successfully!");

    const [rows] = await conn.query("SELECT NOW() AS currentTime");
    console.log("Server Time:", rows[0].currentTime);

    conn.release();
    process.exit(0);
  } catch (err) {
    console.error("Connection FAILED:", err);
    process.exit(1);
  }
})();