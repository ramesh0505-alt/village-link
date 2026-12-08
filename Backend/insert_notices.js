const mysql = require('mysql2');
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'villagelink'
});

const queries = [
    `CREATE TABLE IF NOT EXISTS notices (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        notice_date DATE
    );`,
    `TRUNCATE TABLE notices;`,
    `INSERT INTO notices (title, description, notice_date) VALUES
    ('Village Cleanliness Drive', 'Residents are encouraged to participate in a village-wide cleanliness and sanitation drive covering main roads, public spaces and community areas.', '2026-10-06'),
    ('Drinking Water Conservation Notice', 'Residents are requested to use drinking water carefully and avoid unnecessary wastage, especially during periods of increased demand.', '2026-10-05'),
    ('Community Meeting Announcement', 'A community meeting will be conducted to discuss local development priorities, public facilities and community concerns. Residents are encouraged to participate.', '2026-10-04'),
    ('Road Safety Awareness', 'Residents, pedestrians and vehicle users are requested to follow road-safety practices and take extra care near schools, markets and busy village roads.', '2026-10-03'),
    ('School Area Safety Notice', 'Parents, students and vehicle users are requested to maintain caution around school areas and avoid unnecessary vehicle congestion during school hours.', '2026-10-02'),
    ('Agricultural Field Cleanliness', 'Farmers and agricultural workers are encouraged to keep field surroundings clean and dispose of agricultural waste responsibly.', '2026-10-01'),
    ('Public Facility Maintenance', 'Residents are requested to report damaged public facilities, lighting issues, road problems or other community infrastructure concerns through the appropriate local channels.', '2026-09-29'),
    ('Village Health Awareness', 'Residents are encouraged to maintain clean surroundings, safe drinking water practices and good personal hygiene to support a healthy community.', '2026-09-27'),
    ('Community Event Information', 'Residents are invited to participate in upcoming community activities and local gatherings. Details will be updated through the VillageLink community directory.', '2026-09-25'),
    ('Waste Disposal Awareness', 'Residents are requested to avoid dumping household waste on roadsides, open areas and water channels. Please use appropriate waste collection or disposal arrangements.', '2026-09-23'),
    ('Emergency Contact Information Update', 'Residents are encouraged to check the VillageLink emergency directory for available emergency contact information and keep important numbers accessible.', '2026-09-20'),
    ('Local Business Directory Update', 'Local shop owners and service providers are encouraged to ensure that their business information in the VillageLink directory is accurate and up to date.', '2026-09-18'),
    ('Education Support Awareness', 'Parents and community members are encouraged to support regular school attendance and create a positive learning environment for children.', '2026-09-15'),
    ('Public Road Cleanliness Notice', 'Residents are requested not to leave construction materials, waste or other obstructions on public roads and access paths.', '2026-09-12'),
    ('Village Information Platform Update', 'VillageLink is being developed as a digital information platform for Vanukuru, bringing together local businesses, services, places, events, jobs and community information.', '2026-09-10')
    ;`
];

db.connect(err => {
    if (err) throw err;
    let completed = 0;
    queries.forEach((q, index) => {
        db.query(q, (err) => {
            if (err) console.error(err);
            completed++;
            if (completed === queries.length) process.exit();
        });
    });
});
