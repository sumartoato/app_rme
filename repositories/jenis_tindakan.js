//repositories/jenis_tindakan.js
import { getPool } from '../db.js';
import { DB_error_log, Text_error_log, Text_error_log_json } from '../helpers/db_error_log.js';
import { extractErrorLocation } from '../helpers/common.js';
import bcrypt from 'bcrypt';

export async function getll() {
    try {
        const pool = await getPool();
        const sql = `
            select * from refjenistindakan
        `;

        const [rows] = await pool.query(sql);
        //console.log('[rows] ',[rows] );
        return rows;

    } catch (err) {
        const functionName =new Error().stack.split("\n")[1]?.trim().split(" ")[1] || "UnknownFunction";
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
        var data=await getgenderall();
        console.log('data',data);
    } catch (err) {
        console.error("❌ ERROR DITANGKAP DI CALLER");
        console.error("message:", err.message);
        console.error("clientMessage:", err.clientMessage);
        console.error("statusCode:", err.statusCode);
    }
})();
*/
