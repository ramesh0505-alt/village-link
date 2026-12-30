const db = require("./db");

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

async function run() {
    for (const q of queries) {
        await db.promise().query(q);
    }
    console.log("Events seeded successfully.");
    await db.end();
}

run().catch((err) => {
    console.error("Failed to insert events:", err.message);
    process.exit(1);
});
