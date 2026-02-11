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

