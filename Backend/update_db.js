const db = require("./db");

const queries = [
    `CREATE TABLE IF NOT EXISTS places (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        category VARCHAR(100) NOT NULL,
        description TEXT,
        address TEXT,
        contact VARCHAR(100),
        image VARCHAR(255)
    );`,
    `CREATE TABLE IF NOT EXISTS facilities (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        category VARCHAR(100) NOT NULL,
        description TEXT,
        address TEXT,
        contact VARCHAR(100),
        image VARCHAR(255)
    );`,
    `CREATE TABLE IF NOT EXISTS community_updates (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        update_date DATE,
        image VARCHAR(255)
    );`,
    `CREATE TABLE IF NOT EXISTS education (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        type VARCHAR(100) NOT NULL,
        description TEXT,
        address TEXT,
        contact VARCHAR(100)
    );`
];

async function run() {
    for (const q of queries) {
        await db.promise().query(q);
    }
    console.log("Supplementary tables verified successfully.");
    await db.end();
}

run().catch((err) => {
    console.error("Failed to update schema:", err.message);
    process.exit(1);
});
