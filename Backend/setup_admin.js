const db = require("./db");
const { hashPassword } = require("./auth");

const adminUser = process.env.ADMIN_USERNAME;
const adminPass = process.env.ADMIN_PASSWORD;

if (!adminUser || !adminPass) {
    console.error("Set ADMIN_USERNAME and ADMIN_PASSWORD in .env before running setup_admin.js.");
    process.exit(1);
}

const passwordHash = hashPassword(adminPass);

const queries = [
    `CREATE TABLE IF NOT EXISTS admins (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(255) NOT NULL UNIQUE,
        password_hash VARCHAR(255) NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );`,
    {
        sql: `INSERT INTO admins (username, password_hash) VALUES (?, ?)
              ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash);`,
        params: [adminUser, passwordHash]
    }
];

async function run() {
    for (const q of queries) {
        if (typeof q === "string") {
            await db.promise().query(q);
        } else {
            await db.promise().query(q.sql, q.params);
        }
    }
    console.log(`Admin account "${adminUser}" provisioned with scrypt password hash.`);
    await db.end();
}

run().catch((err) => {
    console.error("Failed to setup admin:", err.message);
    process.exit(1);
});
