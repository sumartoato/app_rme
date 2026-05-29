import pool from './db.js';

try {
  const [rows] = await pool.query('SELECT 1 AS test');
  console.log('DB OK:', rows[0].test);
} catch(e) {
  console.error('DB Error:', e.message);
}
process.exit(0);
