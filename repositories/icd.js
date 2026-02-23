//repositories/icd.js
import { getPool } from '../db.js';
import { DB_error_log, Text_error_log, Text_error_log_json } from '../helpers/db_error_log.js';
import { extractErrorLocation } from '../helpers/common.js';
import bcrypt from 'bcrypt';

export async function getll(page = 1, limit = 50) {
    try {
        const pool = await getPool();

        const offset = (page - 1) * limit;

        // ambil total data
        const [countRows] = await pool.query(
            `SELECT COUNT(*) as total FROM reficd`
        );
        const total = countRows[0].total;

        // ambil data sesuai page
        const [rows] = await pool.query(
            `SELECT * FROM reficd LIMIT ? OFFSET ?`,
            [limit, offset]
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
        const functionName =
            new Error().stack.split("\n")[1]?.trim().split(" ")[1] ||
            "UnknownFunction";

        const { filePath, line, column } = extractErrorLocation(err);

        await DB_error_log("", functionName, {
            message: err.message,
            stack: err.stack,
            filePath,
            line,
            column
        });

        await Text_error_log("", functionName, {
            message: err.message,
            stack: err.stack,
            filePath,
            line,
            column
        });

        await Text_error_log_json("", functionName, {
            message: err.message,
            stack: err.stack,
            filePath,
            line,
            column
        });

        const customError = new Error(err.message);
        customError.statusCode = 500;
        customError.clientMessage =
            `Error di function ${functionName}, silakan hubungi admin.`;

        throw customError;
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
