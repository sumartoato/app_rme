//repositories/refjamkes.js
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
                WHERE nama LIKE ?
            `;
            params.push(`%${search}%`);
        }

        // total data
        const [countRows] = await pool.query(
            `SELECT COUNT(*) as total FROM refjaminankesehatan ${whereClause}`,
            params
        );
        const total = countRows[0].total;

        // data dengan pagination
        const [rows] = await pool.query(
            `SELECT * FROM refjaminankesehatan
             ${whereClause}
             ORDER BY nama ASC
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
        console.error("🔥 Repository getll refjamkes error:", err.message);
        throw err;
    }
}

export async function insert(data) {
    try {
        const pool = await getPool();
        const sql = `
            INSERT INTO refjaminankesehatan (
                nama, alamat, telp, fax,
                create_user, create_date,
                update_user, update_date,
                isActive, JamkesType, status_limit, \`limit\`
            ) VALUES (
                ?, ?, ?, ?,
                ?, NOW(),
                ?, NOW(),
                ?, ?, ?, ?
            )
        `;

        const params = [
            data.nama, data.alamat, data.telp, data.fax,
            data.create_user || null,
            data.update_user || null,
            data.isActive ?? 1, data.JamkesType, data.status_limit ?? 0, data.limit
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
            UPDATE refjaminankesehatan SET
                nama = ?,
                alamat = ?,
                telp = ?,
                fax = ?,
                update_user = ?,
                update_date = NOW(),
                isActive = ?,
                JamkesType = ?,
                status_limit = ?,
                \`limit\` = ?
            WHERE id = ?
        `;

        const params = [
            data.nama, data.alamat, data.telp, data.fax,
            data.update_user || null,
            data.isActive ?? 1, data.JamkesType, data.status_limit ?? 0, data.limit,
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
        const sql = `DELETE FROM refjaminankesehatan WHERE id = ?`;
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
