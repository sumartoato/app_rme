//repositories/icd.js
import { getPool } from '../db.js';
import { DB_error_log, Text_error_log, Text_error_log_json } from '../helpers/db_error_log.js';
import { extractErrorLocation } from '../helpers/common.js';
import bcrypt from 'bcrypt';

export async function getll(page = 1, limit = 50, search = "") {
    try {
        const pool = await getPool();
        const offset = (page - 1) * limit;

        let whereClause = "";
        let params = [];

        if (search) {
            whereClause = `
                WHERE code LIKE ? 
                OR description LIKE ?
            `;
            params.push(`%${search}%`, `%${search}%`);
        }

        // total data
        const [countRows] = await pool.query(
            `SELECT COUNT(*) as total FROM reficd ${whereClause}`,
            params
        );
        const total = countRows[0].total;

        // data dengan pagination
        const [rows] = await pool.query(
            `SELECT * FROM reficd
             ${whereClause}
             ORDER BY code ASC
             LIMIT ? OFFSET ?`,
            [...params, limit, offset]
        );

        return {
            data: rows,
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        };

    } catch (err) {
        throw err;
    }
}

/*
(async () => {
    try {
        var data=await getll();
        console.log('data',data);
    } catch (err) {
        console.error("❌ ERROR DITANGKAP DI CALLER");
        console.error("message:", err.message);
        console.error("clientMessage:", err.clientMessage);
        console.error("statusCode:", err.statusCode);
    }
})();
*/
