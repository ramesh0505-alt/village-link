# VillageLink Individual Project Documentation
## Student: G. Ramesh Babu (Roll No: 24KT1A4912)
### Mentor / Project Guide: M. Deepika

This repository contains the complete academic project documentation and visual evidence artifacts for the individual B.Tech project **VillageLink: Village Information and Local Services Website**.

---

### Directory Layout

```text
project-documentation/
├── README.md                           # Documentation overview and reproduction instructions
├── PROJECT-METADATA.md                 # System specifications and academic metadata
├── report/
│   ├── VillageLink-Project-Report.docx # Editable Microsoft Word report (Times New Roman, 12pt)
│   ├── VillageLink-Project-Report.pdf  # Compiled, publication-ready A4 PDF report (7.26 MB)
│   └── VillageLink-Project-Report.md   # Complete academic report in Markdown format
├── screenshots/
│   ├── website/
│   │   ├── desktop/                    # 32 Desktop viewport screenshots (1440x900)
│   │   ├── mobile/                     # 32 Mobile viewport screenshots (390x844)
│   │   └── full-page/                  # 32 Complete full-page scroll captures
│   ├── source-code/
│   │   ├── html/                       # 32 Dark-themed HTML code snapshots
│   │   ├── css/                        # CSS stylesheets code snapshot
│   │   ├── javascript/                 # 7 Core JS module code snapshots
│   │   └── backend/                    # Node.js backend server.js and db.js code snapshots
│   └── development/                    # Server start, database migration, preview terminal
├── assets/
│   ├── asset-manifest.csv              # Audit manifest of 23 authentic village image assets
│   ├── downloaded/                     # Full catalog of village images
│   └── generated/                      # Sourced/generated digital assets
├── diagrams/
│   ├── system-architecture.png         # 3-tier system architecture diagram
│   ├── user-flow.png                   # Resident & admin user interaction workflow
│   ├── site-map.png                    # Complete 32-page website sitemap
│   ├── data-model.png                  # MySQL relational schema & ER diagram
│   └── folder-structure.png            # Codebase repository architecture diagram
├── implementation/
│   └── page-evidence.md                # Complete mapping table linking all 32 views to screenshots
├── testing/
│   ├── test-plan.md                    # Academic test strategy & acceptance criteria
│   └── test-results.md                 # 10 formal test cases with 100% pass rate
└── references/
    └── bibliography.md                 # Standards, manuals, and academic references
```

---

### Live Application Verification

- **Frontend Website Preview:** [http://localhost:5500/](http://localhost:5500/)
- **Backend REST API Server:** [http://localhost:3001/](http://localhost:3001/) (with live MySQL `villagelink` connection)

---

### Quick Reproduction Instructions

1. **Start the Backend API Server:**
   ```bash
   cd Backend
   node server.js
   ```

2. **Start the Frontend Preview Server:**
   ```bash
   node preview_server.js
   ```

3. **Re-compile Academic Report Formats:**
   ```bash
   node build_full_individual_report.js
   ```
