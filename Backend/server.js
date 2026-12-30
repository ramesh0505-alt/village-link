const express = require("express");
const cors = require("cors");
const crypto = require("crypto");
const path = require("path");
const defaultDb = require("./db");
const { verifyPassword, signSessionToken, verifySessionToken } = require("./auth");

const SESSION_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours

function createApp(db = defaultDb, options = {}) {
    const app = express();
    const sessionSecret =
        options.sessionSecret ||
        process.env.SESSION_SECRET ||
        crypto.randomBytes(32).toString("hex");
    const allowedOrigin = options.allowedOrigin || process.env.ALLOWED_ORIGIN || "http://localhost:3001";

    app.use(cors({ origin: allowedOrigin }));
    app.use(express.json({ limit: "100kb" }));
    app.use(express.static(path.join(__dirname, "../Frontend")));

    function requireAdmin(req, res, next) {
        const header = req.headers.authorization || "";
        if (!header.startsWith("Bearer ")) {
            return res.status(401).json({ error: "Authentication required" });
        }
        const token = header.slice(7).trim();
        const session = verifySessionToken(token, sessionSecret);
        if (!session || session.role !== "admin") {
            return res.status(401).json({ error: "Invalid or expired session" });
        }
        req.admin = session;
        next();
    }

    app.get("/api/health", (req, res) => res.send("VillageLink Server is Working!"));

    app.get("/test-db", (req, res) => {
        db.query("SELECT 1", (err) => {
            if (err) return res.status(500).json({ error: "Database connection failed" });
            res.json({ message: "Database connected successfully!" });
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

    // Protected: complaints contain submitter names and phone numbers
    app.get("/api/complaints", requireAdmin, (req, res) => {
        db.query("SELECT * FROM complaints ORDER BY created_at DESC", (err, results) => {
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
        const body = req.body || {};
        const name = typeof body.name === "string" ? body.name.trim() : "";
        const phone = typeof body.phone === "string" ? body.phone.trim() : "";
        const subject = typeof body.subject === "string" ? body.subject.trim() : "";
        const description = typeof body.description === "string" ? body.description.trim() : "";

        if (!name || !phone || !subject || !description) {
            return res.status(400).json({ error: "Name, phone, subject, and description are required" });
        }
        if (name.length > 255 || phone.length > 20 || subject.length > 255 || description.length > 2000) {
            return res.status(400).json({ error: "One or more fields exceed allowed length" });
        }

        db.query(
            "INSERT INTO complaints (name, phone, subject, description, status) VALUES (?, ?, ?, ?, ?)",
            [name, phone, subject, description, "Pending"],
            (err) => {
                if (err) return res.status(500).json({ error: "Failed to submit complaint" });
                res.status(201).json({ message: "Complaint submitted successfully." });
            }
        );
    });

    app.get("/api/search", (req, res) => {
        const q = typeof req.query.q === "string" ? req.query.q.trim() : "";
        if (q.length < 2) return res.json([]);
        const likeQ = `%${q}%`;

        const queries = [
            new Promise((resolve) => db.query("SELECT id, name as title, description, 'Business' as type FROM businesses WHERE name LIKE ? OR description LIKE ?", [likeQ, likeQ], (e, r) => resolve(r || []))),
            new Promise((resolve) => db.query("SELECT id, name as title, description, 'Service' as type FROM services WHERE name LIKE ? OR description LIKE ?", [likeQ, likeQ], (e, r) => resolve(r || []))),
            new Promise((resolve) => db.query("SELECT id, name as title, description, 'Place' as type FROM places WHERE name LIKE ? OR description LIKE ?", [likeQ, likeQ], (e, r) => resolve(r || []))),
            new Promise((resolve) => db.query("SELECT id, title, description, 'Job' as type FROM jobs WHERE title LIKE ? OR description LIKE ?", [likeQ, likeQ], (e, r) => resolve(r || []))),
            new Promise((resolve) => db.query("SELECT id, title, description, 'Event' as type FROM events WHERE title LIKE ? OR description LIKE ?", [likeQ, likeQ], (e, r) => resolve(r || []))),
            new Promise((resolve) => db.query("SELECT id, title, description, 'Notice' as type FROM notices WHERE title LIKE ? OR description LIKE ?", [likeQ, likeQ], (e, r) => resolve(r || [])))
        ];

        Promise.all(queries)
            .then((results) => {
                let combined = [];
                results.forEach((arr) => {
                    combined = combined.concat(arr);
                });
                res.json(combined);
            })
            .catch(() => {
                res.status(500).json({ error: "Search failed" });
            });
    });

    app.post("/api/login", (req, res) => {
        const body = req.body || {};
        const username = typeof body.username === "string" ? body.username.trim() : "";
        const password = typeof body.password === "string" ? body.password : "";

        if (!username || !password) {
            return res.status(400).json({ success: false, message: "Username and password are required" });
        }

        db.query("SELECT id, username, password_hash FROM admins WHERE username = ?", [username], (err, results) => {
            if (err) {
                return res.status(500).json({ success: false, message: "Authentication service error" });
            }
            if (!results || results.length === 0) {
                return res.status(401).json({ success: false, message: "Invalid credentials" });
            }
            const admin = results[0];
            if (!verifyPassword(password, admin.password_hash)) {
                return res.status(401).json({ success: false, message: "Invalid credentials" });
            }
            const token = signSessionToken(
                { sub: admin.id, username: admin.username, role: "admin", exp: Date.now() + SESSION_TTL_MS },
                sessionSecret
            );
            return res.json({ success: true, message: "Login successful", token });
        });
    });

    return app;
}

if (require.main === module) {
    const port = Number(process.env.PORT) || 3001;
    const app = createApp();
    app.listen(port, () => {
        console.log(`VillageLink server running on http://localhost:${port}`);
    });
}

module.exports = { createApp };
