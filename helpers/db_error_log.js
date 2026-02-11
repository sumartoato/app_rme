//helpers/db_error_log.js
import { getPool } from "../db.js";
import moment from "moment";
import fs from "fs";
import path from "path";

export async function DB_error_log(userId = "", functionName = "", error = {}) {
    try {
        const pool = await getPool();
        const sql = `
            INSERT INTO error_log 
            (
                user_id,
                function_name,
                error_message,
                error_stack,
                file_path,
                line_number,
                column_number,
                created_at
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `;
        const params = [
            userId || "",
            functionName || "",
            error.message || "Unknown error",
            error.stack || "",
            error.filePath || "",
            error.line || null,
            error.column || null,
            moment().format("YYYY-MM-DD HH:mm:ss")
        ];
        await pool.query(sql, params);
        console.log(`📌 Error logged in DB: ${functionName}`);
    } catch (logErr) {
        console.error("❌ GAGAL MENYIMPAN LOG ERROR KE DATABASE:", logErr.message);
    }
}

export async function Text_error_log(userId = "",functionName = "", error = {}) {
    try {
        const logDir = path.resolve("logs");
        const logFile = path.join(
            logDir,
            `error-${moment().format("YYYY-MM-DD")}.log`
        );

        // buat folder logs kalau belum ada
        if (!fs.existsSync(logDir)) {
            fs.mkdirSync(logDir, { recursive: true });
        }

        const logText = `
==============================
Time    : ${moment().format("YYYY-MM-DD HH:mm:ss")}
Function: ${functionName}
UserId  : ${userId}
Message : ${error.message || "Unknown error"}
File    : ${error.filePath || "-"}
Line    : ${error.line || "-"}
Column  : ${error.column || "-"}
Stack   : ${error.stack || "-"}
==============================
`;

        await fs.promises.appendFile(logFile, logText, "utf8");
    } catch (logErr) {
        console.error("❌ GAGAL MENYIMPAN LOG ERROR KE FILE:", logErr.message);
    }
}

export async function Text_error_log_json(userId = "", functionName = "", error = {}) {
    try {
        const logDir = path.resolve("logs");
        const logFile = path.join(
            logDir,
            `error-${moment().format("YYYY-MM-DD")}.jsonl`
        );

        if (!fs.existsSync(logDir)) {
            fs.mkdirSync(logDir, { recursive: true });
        }

        const logObject = {
            timestamp: moment().format("YYYY-MM-DD HH:mm:ss"),
            userId: userId || "",
            functionName: functionName || "",
            message: error.message || "Unknown error",
            filePath: error.filePath || "",
            line: error.line || null,
            column: error.column || null,
            stack: error.stack || ""
        };

        await fs.promises.appendFile(
            logFile,
            JSON.stringify(logObject) + "\n",
            "utf8"
        );
    } catch (logErr) {
        console.error("❌ GAGAL MENYIMPAN LOG ERROR JSON:", logErr.message);
    }
}

export default {
    DB_error_log,
    Text_error_log,
    Text_error_log_json
};