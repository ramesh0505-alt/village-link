const mysql = require('mysql2');
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root', // Assuming empty password for XAMPP default, but user has db.js so I should use that
    database: 'villagelink'
});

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
    );`,
    `INSERT IGNORE INTO places (id, name, category, description, address, contact) VALUES (1, 'Village Temple', 'Religious', 'Historic village temple.', 'Center Square', '');`,
    `INSERT IGNORE INTO facilities (id, name, category, description, address, contact) VALUES (1, 'Primary Health Centre', 'Health', 'Government health centre.', 'Main Road', '104');`,
    `INSERT IGNORE INTO community_updates (id, title, description, update_date) VALUES (1, 'Road Repair Started', 'The main road repair has officially begun.', '2026-10-01');`,
    `INSERT IGNORE INTO education (id, name, type, description, address, contact) VALUES (1, 'Village Primary School', 'Primary', 'Government primary school.', 'School Road', '112233');`
];

db.connect(err => {
    if (err) throw err;
    let completed = 0;
    queries.forEach(q => {
        db.query(q, (err) => {
            if (err) console.error(err);
            completed++;
            if (completed === queries.length) process.exit();
        });
    });
});
