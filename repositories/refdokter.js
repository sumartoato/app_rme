//repositories/refdokter.js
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
                WHERE nama LIKE ? OR spesialis LIKE ? OR NIK LIKE ?
            `;
            params.push(`%${search}%`, `%${search}%`, `%${search}%`);
        }

        // total data
        const [countRows] = await pool.query(
            `SELECT COUNT(*) as total FROM refmdokter ${whereClause}`,
            params
        );
        const total = countRows[0].total;

        // data dengan pagination
        const [rows] = await pool.query(
            `SELECT * FROM refmdokter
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
            INSERT INTO refmdokter (
                nama, id_jenisdok, tgl_masuk,
                tmpt_lahir, tgl_lahir, alamat,
                telp, hp, pendidikan, spesialis,
                id_gender, id_agama, id_goldarah, id_statuskwn,
                create_user, create_date,
                update_user, update_date,
                id_internal, Cabang, OldID,
                status, NIK,
                IHS_ID, IHS_Name, IHS_Status, NoteSatuSehat
            ) VALUES (
                ?, ?, ?,
                ?, ?, ?,
                ?, ?, ?, ?,
                ?, ?, ?, ?,
                ?, NOW(),
                ?, NOW(),
                ?, ?, ?,
                ?, ?,
                ?, ?, ?, ?
            )
        `;

        const params = [
            data.nama, data.id_jenisdok || null, data.tgl_masuk || null,
            data.tmpt_lahir || null, data.tgl_lahir || null, data.alamat || null,
            data.telp || null, data.hp || null, data.pendidikan || null, data.spesialis || null,
            data.id_gender || null, data.id_agama || null, data.id_goldarah || null, data.id_statuskwn || null,
            data.create_user || null,
            data.update_user || null,
            data.id_internal || null, data.Cabang || null, data.OldID || null,
            data.status || null, data.NIK || null,
            data.IHS_ID || null, data.IHS_Name || null, data.IHS_Status || null, data.NoteSatuSehat || null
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
            UPDATE refmdokter SET
                nama = ?,
                id_jenisdok = ?,
                tgl_masuk = ?,
                tmpt_lahir = ?,
                tgl_lahir = ?,
                alamat = ?,
                telp = ?,
                hp = ?,
                pendidikan = ?,
                spesialis = ?,
                id_gender = ?,
                id_agama = ?,
                id_goldarah = ?,
                id_statuskwn = ?,
                update_user = ?,
                update_date = NOW(),
                id_internal = ?,
                Cabang = ?,
                OldID = ?,
                status = ?,
                NIK = ?,
                IHS_ID = ?,
                IHS_Name = ?,
                IHS_Status = ?,
                NoteSatuSehat = ?
            WHERE id = ?
        `;

        const params = [
            data.nama, data.id_jenisdok || null, data.tgl_masuk || null,
            data.tmpt_lahir || null, data.tgl_lahir || null, data.alamat || null,
            data.telp || null, data.hp || null, data.pendidikan || null, data.spesialis || null,
            data.id_gender || null, data.id_agama || null, data.id_goldarah || null, data.id_statuskwn || null,
            data.update_user || null,
            data.id_internal || null, data.Cabang || null, data.OldID || null,
            data.status || null, data.NIK || null,
            data.IHS_ID || null, data.IHS_Name || null, data.IHS_Status || null, data.NoteSatuSehat || null,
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
        const sql = `DELETE FROM refmdokter WHERE id = ?`;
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
