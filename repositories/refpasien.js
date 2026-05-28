//repositories/refpasien.js
import { getPool } from '../db.js';
import { DB_error_log, Text_error_log, Text_error_log_json } from '../helpers/db_error_log.js';
import { extractErrorLocation, generateRMAuth } from '../helpers/common.js';

export async function getll(page = 1, limit = 50, search = "") {
    try {
        const pool = await getPool();
        const offset = (page - 1) * limit;

        let whereClause = "";
        let params = [];

        if (search) {
            whereClause = `
                WHERE nama LIKE ? OR no_rm LIKE ? OR NIK LIKE ?
            `;
            params.push(`%${search}%`, `%${search}%`, `%${search}%`);
        }

        // total data
        const [countRows] = await pool.query(
            `SELECT COUNT(*) as total FROM refmpasien ${whereClause}`,
            params
        );
        const total = countRows[0].total;

        // data dengan pagination
        const [rows] = await pool.query(
            `SELECT * FROM refmpasien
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

        // Auto-generate no_rm based on cabang (branch)
        const cabang = data.cabang;
        if (!cabang) {
            const customError = new Error("cabang wajib diisi untuk generate nomor Rekam Medis");
            customError.statusCode = 400;
            customError.clientMessage = "cabang wajib diisi";
            throw customError;
        }

        const lastNoRm = await getLastRM(cabang);
        data.no_rm = generateRMAuth(cabang, lastNoRm);

        const sql = `
            INSERT INTO refmpasien (
                no_rm, nama, tmpt_lahir, tgl_lahir,
                alamat, id_kel, telp, hp,
                id_gender, id_goldarah, id_agama, id_status_kwn,
                tgl_kun, penanggung, id_jamkes,
                create_user, create_date,
                update_user, update_date,
                no_jamkes, cabang, NIK,
                Alergi, IHS_ID, IHS_Name, IHS_Status, NoteSatuSehat,
                rt, rw
            ) VALUES (
                ?, ?, ?, ?,
                ?, ?, ?, ?,
                ?, ?, ?, ?,
                ?, ?, ?,
                ?, NOW(),
                ?, NOW(),
                ?, ?, ?,
                ?, ?, ?, ?, ?,
                ?, ?
            )
        `;

        const params = [
            data.no_rm, data.nama, data.tmpt_lahir || null, data.tgl_lahir || null,
            data.alamat || null, data.id_kel || null, data.telp || null, data.hp || null,
            data.id_gender || null, data.id_goldarah || null, data.id_agama || null, data.id_status_kwn || null,
            data.tgl_kun || null, data.penanggung || null, data.id_jamkes || null,
            data.create_user || null,
            data.update_user || null,
            data.no_jamkes || null, data.cabang || null, data.NIK || null,
            data.Alergi || null, data.IHS_ID || null, data.IHS_Name || null, data.IHS_Status || null, data.NoteSatuSehat || null,
            data.rt || null, data.rw || null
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
            UPDATE refmpasien SET
                no_rm = ?,
                nama = ?,
                tmpt_lahir = ?,
                tgl_lahir = ?,
                alamat = ?,
                id_kel = ?,
                telp = ?,
                hp = ?,
                id_gender = ?,
                id_goldarah = ?,
                id_agama = ?,
                id_status_kwn = ?,
                tgl_kun = ?,
                penanggung = ?,
                id_jamkes = ?,
                update_user = ?,
                update_date = NOW(),
                no_jamkes = ?,
                cabang = ?,
                NIK = ?,
                Alergi = ?,
                IHS_ID = ?,
                IHS_Name = ?,
                IHS_Status = ?,
                NoteSatuSehat = ?,
                rt = ?,
                rw = ?
            WHERE id = ?
        `;

        const params = [
            data.no_rm, data.nama, data.tmpt_lahir || null, data.tgl_lahir || null,
            data.alamat || null, data.id_kel || null, data.telp || null, data.hp || null,
            data.id_gender || null, data.id_goldarah || null, data.id_agama || null, data.id_status_kwn || null,
            data.tgl_kun || null, data.penanggung || null, data.id_jamkes || null,
            data.update_user || null,
            data.no_jamkes || null, data.cabang || null, data.NIK || null,
            data.Alergi || null, data.IHS_ID || null, data.IHS_Name || null, data.IHS_Status || null, data.NoteSatuSehat || null,
            data.rt || null, data.rw || null,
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

export async function getLastRM(branch) {
    try {
        const pool = await getPool();
        const [rows] = await pool.query(
            `SELECT no_rm FROM refmpasien
             WHERE cabang = ?
             ORDER BY id DESC
             LIMIT 1`,
            [branch]
        );

        return rows.length > 0 ? rows[0].no_rm : null;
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
        const sql = `DELETE FROM refmpasien WHERE id = ?`;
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
