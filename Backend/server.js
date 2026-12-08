const express = require("express");
const cors = require("cors");
const path = require("path");
const db = require("./db"); 

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../Frontend")));

app.get("/api/health", (req, res) => res.send("VillageLink Server is Working!"));
app.get("/test-db", (req, res) => {
    db.query("SELECT 1", (err, results) => {
        if (err) return res.status(500).json({ error: "Database connection failed" });
        res.json({ message: "Database connected successfully!", results });
    });
});

app.get("/api/businesses", (req, res) => {
    db.query("SELECT * FROM businesses", (err, results) => {
        if (err) return res.status(500).json({ error: "Failed to fetch" });
        res.json(results);
    });
});

app.get("/api/notices", (req, res) => {
    db.query("SELECT * FROM notices ORDER BY notice_date DESC", (err, results) => {
        if (err) return res.status(500).json({ error: "Failed to fetch" });
        res.json(results);
    });
});

app.get("/api/events", (req, res) => {
    db.query("SELECT * FROM events ORDER BY event_date ASC", (err, results) => {
        if (err) return res.status(500).json({ error: "Failed to fetch" });
        res.json(results);
    });
});

app.get("/api/emergency-contacts", (req, res) => {
    db.query("SELECT * FROM emergency_contacts", (err, results) => {
        if (err) return res.status(500).json({ error: "Failed to fetch" });
        res.json(results);
    });
});

app.get("/api/services", (req, res) => {
    db.query("SELECT * FROM services", (err, results) => {
        if (err) return res.status(500).json({ error: "Failed to fetch" });
        res.json(results);
    });
});

app.get("/api/jobs", (req, res) => {
    db.query("SELECT * FROM jobs ORDER BY posted_date DESC", (err, results) => {
        if (err) return res.status(500).json({ error: "Failed to fetch" });
        res.json(results);
    });
});

app.get("/api/complaints", (req, res) => {
    db.query("SELECT * FROM complaints", (err, results) => {
        if (err) return res.status(500).json({ error: "Failed to fetch" });
        res.json(results);
    });
});

app.get("/api/village", (req, res) => {
    db.query("SELECT * FROM village_info", (err, results) => {
        if (err) return res.status(500).json({ error: "Failed to fetch" });
        res.json(results);
    });
});

app.get("/api/places", (req, res) => {
    db.query("SELECT * FROM places", (err, results) => {
        if (err) return res.status(500).json({ error: "Failed to fetch" });
        res.json(results);
    });
});

app.get("/api/facilities", (req, res) => {
    db.query("SELECT * FROM facilities", (err, results) => {
        if (err) return res.status(500).json({ error: "Failed to fetch" });
        res.json(results);
    });
});

app.get("/api/community", (req, res) => {
    db.query("SELECT * FROM community_updates ORDER BY update_date DESC", (err, results) => {
        if (err) return res.status(500).json({ error: "Failed to fetch" });
        res.json(results);
    });
});

app.get("/api/education", (req, res) => {
    db.query("SELECT * FROM education", (err, results) => {
        if (err) return res.status(500).json({ error: "Failed to fetch" });
        res.json(results);
    });
});

app.post("/api/complaints", (req, res) => {
    const { name, phone, subject, category, description } = req.body;
    if (!subject || !description) return res.status(400).json({ error: "Required fields missing" });
    
    db.query(
        "INSERT INTO complaints (user_id, subject, description, status) VALUES (?, ?, ?, ?)",
        [1, subject, description, 'Pending'],
        (err, results) => {
            if (err) return res.status(500).json({ error: "Failed to insert" });
            res.json({ message: "Complaint submitted successfully." });
        }
    );
});

app.get("/api/search", (req, res) => {
    const q = req.query.q || '';
    if (q.length < 2) return res.json([]);
    const likeQ = `%${q}%`;
    
    const queries = [
        new Promise(resolve => db.query("SELECT id, name as title, description, 'Business' as type FROM businesses WHERE name LIKE ? OR description LIKE ?", [likeQ, likeQ], (e,r) => resolve(r||[]))),
        new Promise(resolve => db.query("SELECT id, name as title, description, 'Service' as type FROM services WHERE name LIKE ? OR description LIKE ?", [likeQ, likeQ], (e,r) => resolve(r||[]))),
        new Promise(resolve => db.query("SELECT id, name as title, description, 'Place' as type FROM places WHERE name LIKE ? OR description LIKE ?", [likeQ, likeQ], (e,r) => resolve(r||[]))),
        new Promise(resolve => db.query("SELECT id, title, description, 'Job' as type FROM jobs WHERE title LIKE ? OR description LIKE ?", [likeQ, likeQ], (e,r) => resolve(r||[]))),
        new Promise(resolve => db.query("SELECT id, title, description, 'Event' as type FROM events WHERE title LIKE ? OR description LIKE ?", [likeQ, likeQ], (e,r) => resolve(r||[]))),
        new Promise(resolve => db.query("SELECT id, title, description, 'Notice' as type FROM notices WHERE title LIKE ? OR description LIKE ?", [likeQ, likeQ], (e,r) => resolve(r||[])))
    ];
    
    Promise.all(queries).then(results => {
        let combined = [];
        results.forEach(arr => combined = combined.concat(arr));
        res.json(combined);
    }).catch(err => {
        res.status(500).json({ error: "Search failed" });
    });
});

app.post("/api/login", (req, res) => {
    const { username, password } = req.body;
    db.query("SELECT * FROM admins WHERE username = ? AND password = ?", [username, password], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length > 0) {
            res.json({ success: true, message: "Login successful" });
        } else {
            res.status(401).json({ success: false, message: "Invalid credentials" });
        }
    });
});

app.listen(3001, () => {
    console.log("VillageLink server running on http://localhost:3001");
});