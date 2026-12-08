const mysql = require('mysql2');
const db = mysql.createConnection({ host: 'localhost', user: 'root', password: 'root', database: 'villagelink' });

const queries = [
    `CREATE TABLE IF NOT EXISTS admins (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL
    );`,
    `INSERT IGNORE INTO admins (username, password) VALUES ('admin', 'admin123');`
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
