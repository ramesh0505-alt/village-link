# VillageLink

A full-stack community portal for a village, connecting residents with local businesses, notices, events, emergency contacts, facilities, jobs, and governance services.

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript (`Frontend/`)
- **Backend:** Node.js, Express 5, MySQL (`Backend/server.js`)
- **Database:** MySQL (`Database/villagelink.sql`)

## Project Structure

```text
VillageLink/
├── Backend/               # Express API server & static file serving
│   ├── server.js          # Main Express server (port 3001)
│   └── package.json
├── Database/
│   └── villagelink.sql    # MySQL schema & seed data
├── Frontend/              # Multi-page web UI (index, events, businesses, admin, etc.)
├── project-documentation/ # Project docs, diagrams, screenshots, and test reports
├── images/
└── webimages/
```

## Getting Started

1. **Import the database:**
   Import `Database/villagelink.sql` into your MySQL server and ensure `Backend/db.js` matches your MySQL credentials.

2. **Install backend dependencies and start the server:**
   ```bash
   cd Backend
   npm install
   npm start
   ```

3. **Open the app:**
   Visit `http://localhost:3001` in your browser.
