// helpers/common.js
export function extractErrorLocation(error) {
    if (!error?.stack) return {};

    // format ESM: file:///C:/path/file.js:line:column
    const match = error.stack.match(
        /(file:\/\/\/.*?):(\d+):(\d+)/
    );

    if (!match) return {};

    return {
        filePath: match[1].replace('file:///', ''),
        line: Number(match[2]),
        column: Number(match[3])
    };
}

/**
 * Generate RM (Rekam Medis) number based on branch code.
 * Replicates the MSSQL stored procedure `spGenerateRMAuth` logic.
 *
 * Format: LL-MM-RR (e.g., "01-01-01")
 * - Right (RR) increments first (0-99)
 * - When RR reaches 99, resets to 00 and Left (LL) increments
 * - When LL reaches 99, resets to 00 and Middle (MM) increments
 * - When all reach 99, resets to 00-00-00
 *
 * @param {string} branch - Branch code (e.g., "MED", "MIT")
 * @param {string|null} lastNoRm - Last no_rm from DB for this branch, or null if none exists
 * @returns {string} Generated RM number in format "LL-MM-RR"
 *
 * @example
 * generateRMAuth("MED", "01-01-01")   // "01-01-02"
 * generateRMAuth("MED", "01-01-99")   // "02-01-00"
 * generateRMAuth("MED", "99-01-99")   // "00-02-00"
 * generateRMAuth("MED", null)         // "00-00-01"  (first record)
 */
export function generateRMAuth(branch, lastNoRm) {
    let leftNoRm, midleNoRm, rightNoRm;

    if (!lastNoRm) {
        // First record for this branch → start from 00-00-01
        leftNoRm = 0;
        midleNoRm = 0;
        rightNoRm = 1;
    } else {
        // Parse existing RM: "LL-MM-RR"
        leftNoRm = parseInt(lastNoRm.substring(0, 2), 10);
        midleNoRm = parseInt(lastNoRm.substring(3, 5), 10);
        rightNoRm = parseInt(lastNoRm.substring(6, 8), 10);

        if (rightNoRm < 99) {
            rightNoRm += 1;
        } else {
            rightNoRm = 0;
            if (leftNoRm < 99) {
                leftNoRm += 1;
            } else {
                leftNoRm = 0;
                if (midleNoRm < 99) {
                    midleNoRm += 1;
                } else {
                    midleNoRm = 0;
                }
            }
        }
    }

    // Pad each part to 2 digits
    const left = String(leftNoRm).padStart(2, '0');
    const mid = String(midleNoRm).padStart(2, '0');
    const right = String(rightNoRm).padStart(2, '0');

    return `${left}-${mid}-${right}`;
}

