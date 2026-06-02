//repositories/refobat.js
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
                OR komposisi LIKE ?
            `;
            params.push(`%${search}%`, `%${search}%`);
        }

        // total data
        const [countRows] = await pool.query(
            `SELECT COUNT(*) as total FROM vrefobat ${whereClause}`,
            params
        );
        const total = countRows[0].total;

        // data dengan pagination
        const [rows] = await pool.query(
            `SELECT * FROM vrefobat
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
            INSERT INTO refobat (
                nama, isi, id_jenis, id_logo, id_prod,
                sat_beli, sat_jual, qjb, hbeli, hjual, hp,
                non_aktif, create_user, create_date,
                update_user, update_date,
                id_moving, id_distributor, id_principal,
                id_golongan_obat, komposisi, id_moving_po,
                kena_pajak, isi_per_box
            ) VALUES (
                ?, ?, ?, ?, ?,
                ?, ?, ?, ?, ?, ?,
                ?, ?, NOW(),
                ?, NOW(),
                ?, ?, ?,
                ?, ?, ?,
                ?, ?
            )
        `;

        const params = [
            data.nama, data.isi, data.id_jenis, data.id_logo, data.id_prod,
            data.sat_beli, data.sat_jual, data.qjb, data.hbeli, data.hjual, data.hp,
            data.non_aktif || 0, data.create_user || null,
            data.update_user || null,
            data.id_moving, data.id_distributor, data.id_principal,
            data.id_golongan_obat, data.komposisi, data.id_moving_po,
            data.kena_pajak || 0, data.isi_per_box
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
            UPDATE refobat SET
                nama = ?,
                isi = ?,
                id_jenis = ?,
                id_logo = ?,
                id_prod = ?,
                sat_beli = ?,
                sat_jual = ?,
                qjb = ?,
                hbeli = ?,
                hjual = ?,
                hp = ?,
                non_aktif = ?,
                update_user = ?,
                update_date = NOW(),
                id_moving = ?,
                id_distributor = ?,
                id_principal = ?,
                id_golongan_obat = ?,
                komposisi = ?,
                id_moving_po = ?,
                kena_pajak = ?,
                isi_per_box = ?
            WHERE id = ?
        `;

        const params = [
            data.nama, data.isi, data.id_jenis, data.id_logo, data.id_prod,
            data.sat_beli, data.sat_jual, data.qjb, data.hbeli, data.hjual, data.hp,
            data.non_aktif || 0, data.update_user || null,
            data.id_moving, data.id_distributor, data.id_principal,
            data.id_golongan_obat, data.komposisi, data.id_moving_po,
            data.kena_pajak || 0, data.isi_per_box,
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
        const sql = `DELETE FROM refobat WHERE id = ?`;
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
