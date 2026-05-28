//repositories/reftindakan.js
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
            `SELECT COUNT(*) as total FROM reftindakan ${whereClause}`,
            params
        );
        const total = countRows[0].total;

        // data dengan pagination
        const [rows] = await pool.query(
            `SELECT * FROM reftindakan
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
        throw err;
    }
}

export async function insert(data) {
    try {
        const pool = await getPool();
        const sql = `
            INSERT INTO reftindakan (
                nama, id_jenis, hbeli, hjual,
                create_user, create_date,
                update_user, update_date,
                sts_ctk_krtu, IsEdit, IsActive,
                hjual_jamkes
            ) VALUES (
                ?, ?, ?, ?,
                ?, NOW(),
                ?, NOW(),
                ?, ?, ?,
                ?
            )
        `;

        const params = [
            data.nama, data.id_jenis, data.hbeli, data.hjual,
            data.create_user || null,
            data.update_user || null,
            data.sts_ctk_krtu || 0, data.IsEdit || 0, data.IsActive || 1,
            data.hjual_jamkes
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
            UPDATE reftindakan SET
                nama = ?,
                id_jenis = ?,
                hbeli = ?,
                hjual = ?,
                update_user = ?,
                update_date = NOW(),
                sts_ctk_krtu = ?,
                IsEdit = ?,
                IsActive = ?,
                hjual_jamkes = ?
            WHERE id = ?
        `;

        const params = [
            data.nama, data.id_jenis, data.hbeli, data.hjual,
            data.update_user || null,
            data.sts_ctk_krtu || 0, data.IsEdit || 0, data.IsActive || 1,
            data.hjual_jamkes,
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
        const sql = `DELETE FROM reftindakan WHERE id = ?`;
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
