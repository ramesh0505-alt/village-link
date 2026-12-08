const mysql = require('mysql2');
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'villagelink'
});

const queries = [
    `DROP TABLE IF EXISTS events;`,
    `CREATE TABLE events (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        event_date DATE,
        location VARCHAR(255),
        image VARCHAR(255)
    );`,
    `INSERT INTO events (title, description, event_date, location, image) VALUES
    ('Village Cleanliness & Community Day', 'Residents and volunteers come together for a community cleanliness activity and neighbourhood awareness program.', '2026-10-12', 'Village Community Area', 'images/events_demo.jpg'),
    ('Farmers Community Meet', 'A local gathering for farmers and agricultural workers to discuss farming activities, equipment support and local agricultural needs.', '2026-10-18', 'Village Community Hall', 'images/agriculture-demo.jpg'),
    ('Village Sports & Youth Day', 'A community sports and recreation day featuring activities for local children and youth.', '2026-10-25', 'Village Ground', 'images/traditional-village-celebration.jpg')
    ;`
];

db.connect(err => {
    if (err) throw err;
    let completed = 0;
    
    // Execute sequentially
    const runNext = () => {
        if (completed >= queries.length) {
            process.exit();
            return;
        }
        
        db.query(queries[completed], (err) => {
            if (err) {
                console.error(err);
                process.exit(1);
            }
            completed++;
            runNext();
        });
    };
    runNext();
});
