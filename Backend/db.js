const mysql = require("mysql2");
const fs = require("fs");
const path = require("path");

// Lightweight .env loader (zero external dependencies)
function loadEnvFile() {
    const candidates = [
        path.join(__dirname, ".env"),
        path.join(__dirname, "../.env")
    ];
    for (const file of candidates) {
        if (!fs.existsSync(file)) continue;
        const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
        for (const raw of lines) {
            const line = raw.trim();
            if (!line || line.startsWith("#")) continue;
            const eq = line.indexOf("=");
            if (eq === -1) continue;
            const key = line.slice(0, eq).trim();
            let val = line.slice(eq + 1).trim();
            if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
                val = val.slice(1, -1);
            }
            if (!(key in process.env)) {
                process.env[key] = val;
            }
        }
        break;
    }
}

loadEnvFile();

const db = mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "villagelink",
    waitForConnections: true,
    connectionLimit: 10
});

module.exports = db;
module.exports.loadEnvFile = loadEnvFile;
