//repositories/refprincipalobat.js
import { getPool } from '../db.js';
import { DB_error_log, Text_error_log, Text_error_log_json } from '../helpers/db_error_log.js';
import { extractErrorLocation } from '../helpers/common.js';

export async function getll(page = 1, limit = 50, search = "") {
    try {
        const pool = await getPool();
        const offset = (page - 1) * limit;

        let whereClause = "";
        let params = [];

        if (search) {
            whereClause = `
                WHERE Principal LIKE ?
            `;
            params.push(`%${search}%`);
        }

        // total data
        const [countRows] = await pool.query(
            `SELECT COUNT(*) as total FROM refprincipalobat ${whereClause}`,
            params
        );
        const total = countRows[0].total;

        // data dengan pagination
        const [rows] = await pool.query(
            `SELECT * FROM refprincipalobat
             ${whereClause}
             ORDER BY Principal ASC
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

export async function getlls() {
    try {
        const pool = await getPool();
        const sql = `
            SELECT * FROM refprincipalobat
            ORDER BY Principal ASC
        `;

        const [rows] = await pool.query(sql);
        return rows;

    } catch (err) {
        throw err;
    }
}

export async function insert(data) {
    try {
        const pool = await getPool();
        const sql = `
            INSERT INTO refprincipalobat (
                Principal
            ) VALUES (
                ?
            )
        `;

        const params = [
            data.Principal
        ];

        const [result] = await pool.query(sql, params);
        return result;

    } catch (err) {
        const functionName = new Error().stack.split("\n")[1]?.trim().split(" ")[1] || "UnknownFunction";
        const { filePath, line, column } = extractErrorLocation(err);

        console.error(`🔥 Error di ${functionName}`);
        console.error(`📂 File   : ${filePath}`);
        console.error(`📍 Line   : ${line}, Column: ${column}`);
        console.error(`💥 Message: ${err.message}`);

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

export async function update(id, data) {
    try {
        const pool = await getPool();
        const sql = `
            UPDATE refprincipalobat SET
                Principal = ?
            WHERE id = ?
        `;

        const params = [
            data.Principal,
            id
        ];

        const [result] = await pool.query(sql, params);
        return result;

    } catch (err) {
        const functionName = new Error().stack.split("\n")[1]?.trim().split(" ")[1] || "UnknownFunction";
        const { filePath, line, column } = extractErrorLocation(err);

        console.error(`🔥 Error di ${functionName}`);
        console.error(`📂 File   : ${filePath}`);
        console.error(`📍 Line   : ${line}, Column: ${column}`);
        console.error(`💥 Message: ${err.message}`);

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

export async function remove(id) {
    try {
        const pool = await getPool();
        const sql = `DELETE FROM refprincipalobat WHERE id = ?`;
        const [result] = await pool.query(sql, [id]);
        return result;

    } catch (err) {
        const functionName = new Error().stack.split("\n")[1]?.trim().split(" ")[1] || "UnknownFunction";
        const { filePath, line, column } = extractErrorLocation(err);

        console.error(`🔥 Error di ${functionName}`);
        console.error(`📂 File   : ${filePath}`);
        console.error(`📍 Line   : ${line}, Column: ${column}`);
        console.error(`💥 Message: ${err.message}`);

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
