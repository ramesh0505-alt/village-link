# VillageLink Quality Assurance & Test Plan
## Academic Testing Strategy, Methodologies & Acceptance Criteria

### 1. Overview
The testing phase for **VillageLink** verifies that the system satisfies all operational, functional, aesthetic, and architectural requirements for rural residents, local business operators, and Panchayat administrators.

### 2. Testing Objectives
1. **Functional Integrity:** Ensure navigation links, dynamic API endpoints, search queries, and form inputs behave predictably without uncaught runtime exceptions.
2. **Responsive Rendering:** Validate desktop (1440px) and mobile viewport (390px) layouts against UI breakage or content truncation.
3. **API & Database Reliability:** Verify data consistency between MySQL relational tables and client DOM elements via REST JSON responses.
4. **Resilience & Fallback Handling:** Verify that details pages gracefully display placeholder alerts when query parameters are absent.

### 3. Testing Levels

#### 3.1 Unit Testing
- Individual JavaScript utilities (e.g., query string extraction in `details.js`, dynamic URL parameter formatting).
- CSS responsive media query breakpoints (`@media (max-width: 768px)`).
- SQL query execution strings in `Backend/server.js`.

#### 3.2 Integration Testing
- Frontend fetch interaction with Express backend on `http://localhost:3001/api`.
- Omnibox unified search querying union across `businesses`, `services`, `places`, `jobs`, `events`, and `notices`.
- Admin authentication credentials verified against `admins` table.

#### 3.3 Validation & System Testing
- Complete resident workflow: Discovering local businesses, browsing village healthcare facilities, dialing emergency hotlines, and submitting civic complaints.

### 4. Test Environment
- **Operating System:** Windows 10/11 64-bit
- **Runtime:** Node.js v24.16.0
- **Database Engine:** MySQL Server 8.0 on localhost:3306
- **HTTP Daemon:** Preview Server on localhost:5500 & Express API on localhost:3001
- **Client Browsers Tested:** Google Chrome 120+, Microsoft Edge 120+
