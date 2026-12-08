const fs = require('fs');
const path = require('path');

const HEAD = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>VillageLink | __TITLE__</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Merriweather:wght@400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.2.3/dist/css/bootstrap.min.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>`;

const NAVBAR = `
  <nav class="navbar navbar-expand-lg sticky-top premium-nav bg-white shadow-sm">
    <div class="container">
      <a class="navbar-brand d-flex align-items-center" href="index.html">
        <span class="fw-bold text-dark font-serif fs-4">VillageLink.</span>
      </a>
      <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav mx-auto">
          <li class="nav-item"><a class="nav-link px-3" href="index.html">Home</a></li>
          
          <li class="nav-item dropdown">
            <a class="nav-link px-3 dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">Explore</a>
            <ul class="dropdown-menu border-0 shadow">
              <li><a class="dropdown-item py-2" href="explore.html">Overview</a></li>
              <li><a class="dropdown-item py-2" href="businesses.html">Businesses</a></li>
              <li><a class="dropdown-item py-2" href="places.html">Places</a></li>
              <li><a class="dropdown-item py-2" href="services.html">Services</a></li>
              <li><a class="dropdown-item py-2" href="events.html">Events</a></li>
              <li><a class="dropdown-item py-2" href="notices.html">Notices</a></li>
            </ul>
          </li>

          <li class="nav-item dropdown">
            <a class="nav-link px-3 dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">Village</a>
            <ul class="dropdown-menu border-0 shadow">
              <li><a class="dropdown-item py-2" href="village.html">About Village</a></li>
              <li><a class="dropdown-item py-2" href="facilities.html">Facilities</a></li>
              <li><a class="dropdown-item py-2" href="governance.html">Governance</a></li>
              <li><a class="dropdown-item py-2" href="education.html">Education</a></li>
              <li><a class="dropdown-item py-2" href="health.html">Health</a></li>
              <li><a class="dropdown-item py-2" href="transport.html">Transport</a></li>
              <li><a class="dropdown-item py-2" href="agriculture.html">Agriculture</a></li>
            </ul>
          </li>

          <li class="nav-item dropdown">
            <a class="nav-link px-3 dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">Community</a>
            <ul class="dropdown-menu border-0 shadow">
              <li><a class="dropdown-item py-2" href="community.html">Community Updates</a></li>
              <li><a class="dropdown-item py-2" href="gallery.html">Gallery</a></li>
              <li><a class="dropdown-item py-2" href="complaints.html">Complaints</a></li>
            </ul>
          </li>

          <li class="nav-item"><a class="nav-link px-3" href="jobs.html">Jobs</a></li>
        </ul>
        <div class="d-flex align-items-center mt-3 mt-lg-0">
          <a href="search.html" class="text-dark me-4 fs-5"><i class="fas fa-search"></i></a>
          <a href="emergency.html" class="btn btn-outline-danger fw-bold rounded-0 px-4">Emergency</a>
        </div>
      </div>
    </div>
  </nav>
`;

const FOOTER = `
  <footer class="bg-dark text-light py-5 mt-auto">
    <div class="container py-4">
      <div class="row border-bottom border-secondary pb-5 mb-4">
        <div class="col-lg-4 mb-4 mb-lg-0">
          <h3 class="font-serif text-white mb-3">VillageLink.</h3>
          <p class="text-secondary mb-4" style="max-width: 300px;">A digital platform dedicated to connecting our village, providing information, and supporting local growth.</p>
        </div>
        <div class="col-6 col-md-2 mb-4 mb-md-0">
          <h6 class="text-uppercase tracking-wider fw-bold mb-4" style="font-size:0.8rem; color:#A0AEC0;">Explore</h6>
          <ul class="list-unstyled footer-links">
            <li><a href="businesses.html">Businesses</a></li>
            <li><a href="places.html">Places</a></li>
            <li><a href="services.html">Services</a></li>
            <li><a href="events.html">Events</a></li>
            <li><a href="jobs.html">Jobs</a></li>
          </ul>
        </div>
        <div class="col-6 col-md-2 mb-4 mb-md-0">
          <h6 class="text-uppercase tracking-wider fw-bold mb-4" style="font-size:0.8rem; color:#A0AEC0;">Village</h6>
          <ul class="list-unstyled footer-links">
            <li><a href="village.html">About Village</a></li>
            <li><a href="facilities.html">Facilities</a></li>
            <li><a href="governance.html">Governance</a></li>
            <li><a href="education.html">Education</a></li>
            <li><a href="health.html">Health</a></li>
          </ul>
        </div>
        <div class="col-6 col-md-2">
          <h6 class="text-uppercase tracking-wider fw-bold mb-4" style="font-size:0.8rem; color:#A0AEC0;">Community</h6>
          <ul class="list-unstyled footer-links">
            <li><a href="community.html">Updates</a></li>
            <li><a href="gallery.html">Gallery</a></li>
            <li><a href="complaints.html">Complaints</a></li>
            <li><a href="notices.html">Notices</a></li>
          </ul>
        </div>
        <div class="col-6 col-md-2">
          <h6 class="text-uppercase tracking-wider fw-bold mb-4" style="font-size:0.8rem; color:#A0AEC0;">Support</h6>
          <ul class="list-unstyled footer-links">
            <li><a href="emergency.html" class="text-danger fw-bold">Emergency</a></li>
            <li><a href="contact.html">Contact Us</a></li>
          </ul>
        </div>
      </div>
      <div class="text-center text-secondary small">
        &copy; 2026 VillageLink. Designed for our community.
      </div>
    </div>
  </footer>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.2.3/dist/js/bootstrap.bundle.min.js"></script>
  <script src="js/api.js"></script>
  <script src="js/main.js"></script>
  __PAGE_SCRIPT__
</body>
</html>
`;

function generatePage(filename, title, content, scriptFile = '') {
  const head = HEAD.replace('__TITLE__', title);
  let pageScript = scriptFile ? `<script src="js/${scriptFile}"></script>` : '';
  let finalHtml = head + NAVBAR + content + FOOTER.replace('__PAGE_SCRIPT__', pageScript);
  fs.writeFileSync(path.join(__dirname, filename), finalHtml);
}

// ----------------------------------------------------
// HOMEPAGE
// ----------------------------------------------------
const indexContent = `
  <!-- HERO -->
  <section class="hero-section position-relative bg-light overflow-hidden">
    <div class="container h-100 position-relative" style="z-index:2;">
      <div class="row h-100 align-items-center">
        <div class="col-lg-6 py-5 py-lg-0">
          <span class="text-primary text-uppercase tracking-wider fw-bold small mb-3 d-block">Welcome to VillageLink</span>
          <h1 class="font-serif fw-bold text-dark mb-4 display-3" style="letter-spacing:-0.03em; line-height:1.1;">Everything about<br>your village.</h1>
          <p class="lead text-secondary mb-5" style="max-width:450px;">Discover local places, businesses, services, events, jobs and important village information in one place.</p>
          <div class="d-flex flex-wrap gap-3">
            <a href="explore.html" class="btn btn-primary rounded-0 px-5 py-3 fw-bold tracking-wider text-uppercase">Explore Village</a>
            <a href="services.html" class="btn btn-outline-dark rounded-0 px-5 py-3 fw-bold tracking-wider text-uppercase">Discover Services</a>
          </div>
        </div>
      </div>
    </div>
    <div class="hero-image-bg d-none d-lg-block position-absolute top-0 end-0 h-100" style="width: 50%;">
      <img src="images/hero.png" alt="Village" class="w-100 h-100" style="object-fit:cover;">
    </div>
  </section>

  <!-- SEARCH BANNER -->
  <section class="py-4 bg-primary text-white">
    <div class="container">
      <div class="row align-items-center justify-content-center">
        <div class="col-lg-8 text-center">
          <h4 class="font-serif mb-3">What are you looking for?</h4>
          <form action="search.html" method="GET" class="d-flex shadow-sm">
            <input type="text" name="q" class="form-control form-control-lg border-0 rounded-0 px-4" placeholder="Search businesses, services, places, jobs..." required>
            <button type="submit" class="btn btn-dark rounded-0 px-4 px-md-5 fw-bold"><i class="fas fa-search me-2"></i> Search</button>
          </form>
        </div>
      </div>
    </div>
  </section>

  <!-- DISCOVER AROUND YOU -->
  <section class="py-section-lg bg-offwhite">
    <div class="container">
      <div class="mb-5">
        <span class="text-accent text-uppercase tracking-wider fw-bold small mb-2 d-block">Explore VillageLink</span>
        <h2 class="font-serif display-5 fw-bold text-dark">Discover Around You</h2>
      </div>
      
      <div class="row g-4">
        <!-- Large Featured Business Area -->
        <div class="col-lg-6">
          <a href="businesses.html" class="text-decoration-none d-block h-100">
            <div class="position-relative h-100 overflow-hidden" style="min-height: 400px; background: #000;">
              <img src="images/service_demo.jpg" alt="Businesses" class="w-100 h-100 opacity-75" style="object-fit:cover; position:absolute; top:0; left:0; transition: transform 0.5s;">
              <div class="position-absolute bottom-0 start-0 p-5 w-100" style="background: linear-gradient(transparent, rgba(0,0,0,0.9));">
                <h3 class="font-serif text-white mb-2 fs-2">Local Businesses</h3>
                <p class="text-white-50 mb-0 fs-5">Find shops, restaurants and commerce.</p>
              </div>
            </div>
          </a>
        </div>
        
        <div class="col-lg-6 d-flex flex-column gap-4">
          <a href="services.html" class="text-decoration-none d-block flex-grow-1 bg-white p-4 p-md-5 hover-lift border">
            <div class="d-flex justify-content-between align-items-center h-100">
              <div>
                <h4 class="font-serif text-dark mb-2 fs-3">Essential Services</h4>
                <p class="text-secondary mb-0">Healthcare, transport, repair & more.</p>
              </div>
              <i class="fas fa-arrow-right text-primary fs-3"></i>
            </div>
          </a>
          <a href="places.html" class="text-decoration-none d-block flex-grow-1 bg-white p-4 p-md-5 hover-lift border">
            <div class="d-flex justify-content-between align-items-center h-100">
              <div>
                <h4 class="font-serif text-dark mb-2 fs-3">Important Places</h4>
                <p class="text-secondary mb-0">Schools, temples, health centres.</p>
              </div>
              <i class="fas fa-arrow-right text-primary fs-3"></i>
            </div>
          </a>
        </div>
      </div>
    </div>
  </section>

  <!-- VILLAGE STORY -->
  <section class="py-section-lg bg-white">
    <div class="container">
      <div class="row align-items-center">
        <div class="col-lg-6 mb-5 mb-lg-0 pe-lg-5">
          <img src="images/about_village.jpg" alt="Village" class="w-100" style="height:550px; object-fit:cover;">
        </div>
        <div class="col-lg-5">
          <span class="text-primary text-uppercase tracking-wider fw-bold small mb-3 d-block">About Our Village</span>
          <h2 class="font-serif display-5 fw-bold text-dark mb-4" style="line-height:1.2;">More Than a Place.<br>It's Our Community.</h2>
          <p class="lead text-secondary mb-5">Nestled in the heart of nature, our village blends rich cultural heritage with modern aspirations. Discover our history, local economy, and the people who make it special.</p>
          <a href="village.html" class="btn btn-outline-dark rounded-0 px-5 py-3 fw-bold tracking-wider text-uppercase">Learn About The Village</a>
        </div>
      </div>
    </div>
  </section>

  <!-- WHAT'S HAPPENING (COMBINED NOTICES/EVENTS/COMMUNITY) -->
  <section class="py-section-lg bg-offwhite" id="home-whats-happening" style="display:none;">
    <div class="container">
      <div class="d-flex justify-content-between align-items-end mb-5 border-bottom pb-4">
        <h2 class="font-serif display-5 fw-bold text-dark mb-0">What's Happening</h2>
        <a href="community.html" class="text-dark fw-bold text-decoration-none d-none d-md-block">View Community Board</a>
      </div>
      <div class="row" id="happening-container">
        <!-- JS Injected -->
      </div>
    </div>
  </section>

  <!-- OPPORTUNITIES (JOBS) -->
  <section class="py-section-lg bg-white" id="home-opportunities" style="display:none;">
    <div class="container">
      <div class="mb-5 text-center">
        <h2 class="font-serif display-5 fw-bold text-dark">Local Opportunities</h2>
        <p class="text-secondary">Find jobs and activities near you.</p>
      </div>
      <div id="jobs-container" class="border-top">
        <!-- JS Injected Rows -->
      </div>
      <div class="text-center mt-5">
        <a href="jobs.html" class="btn btn-outline-dark rounded-0 px-5 py-3 fw-bold tracking-wider text-uppercase">View All Jobs</a>
      </div>
    </div>
  </section>

  <!-- EMERGENCY -->
  <section class="py-section-lg bg-dark text-white" id="home-emergency" style="display:none;">
    <div class="container">
      <div class="text-center mb-5">
        <h2 class="font-serif display-5 fw-bold text-white mb-3">Need Help?</h2>
        <p class="lead text-secondary">Important contacts, when every second matters.</p>
      </div>
      <div class="row g-4 justify-content-center" id="emergency-container">
        <!-- JS Injected -->
      </div>
    </div>
  </section>

  <!-- VILLAGE VISUALS -->
  <section class="py-section-lg bg-white">
    <div class="container">
      <div class="text-center mb-5">
        <h2 class="font-serif display-5 fw-bold text-dark">Life Around Our Village</h2>
      </div>
      <div class="gallery-wrapper" id="home-gallery">
        <!-- Pure CSS Grid Masonry -->
        <div class="gallery-item large"><img src="images/traditional-village-celebration.jpg" alt="Culture"></div>
        <div class="gallery-item"><img src="images/events_demo.jpg" alt="Event"></div>
        <div class="gallery-item"><img src="images/health_demo.jpg" alt="Health"></div>
        <div class="gallery-item"><img src="images/festival_demo.jpg" alt="Festival"></div>
        <div class="gallery-item large"><img src="images/village_vertical_demo.jpg" alt="Vertical" style="object-position:top;"></div>
      </div>
      <div class="text-center mt-5">
        <a href="gallery.html" class="text-dark fw-bold text-decoration-none border-bottom border-dark pb-1">View Full Gallery &rarr;</a>
      </div>
    </div>
  </section>
`;

fs.writeFileSync(path.join(__dirname, 'index.html'), HEAD.replace('__TITLE__', 'Home') + NAVBAR + indexContent + FOOTER.replace('__PAGE_SCRIPT__', '<script src="js/home.js"></script>'));

// ----------------------------------------------------
// EXPLORE PAGE
// ----------------------------------------------------
const exploreContent = `
  <section class="py-section-md bg-light border-bottom">
    <div class="container">
      <h1 class="font-serif display-4 fw-bold text-dark mb-3">Explore Your Village</h1>
      <p class="lead text-secondary" style="max-width:600px;">Discover everything your village has to offer, categorized for easy access.</p>
    </div>
  </section>
  <section class="py-section-lg bg-white">
    <div class="container">
      <div class="row g-4">
        <!-- Manual Grid to ensure layout control -->
        <div class="col-md-6 col-lg-8">
            <a href="businesses.html" class="d-block text-decoration-none bg-dark text-white p-5 h-100 position-relative overflow-hidden group">
                <img src="images/service_demo.jpg" class="position-absolute top-0 start-0 w-100 h-100 opacity-50" style="object-fit:cover;">
                <div class="position-relative z-index-1">
                    <h2 class="font-serif fs-1 mb-3">Businesses</h2>
                    <p class="fs-5 text-light mb-0">Shops, restaurants, repair, and commerce.</p>
                    <i class="fas fa-arrow-right fs-2 mt-4 text-primary"></i>
                </div>
            </a>
        </div>
        <div class="col-md-6 col-lg-4">
            <a href="places.html" class="d-block text-decoration-none bg-primary text-white p-5 h-100 group">
                <h2 class="font-serif fs-2 mb-3">Places</h2>
                <p class="text-light mb-0">Important village locations and landmarks.</p>
                <i class="fas fa-arrow-right fs-4 mt-4"></i>
            </a>
        </div>
        <div class="col-md-6 col-lg-4">
            <a href="services.html" class="d-block text-decoration-none bg-light border text-dark p-5 h-100 group">
                <h2 class="font-serif fs-2 mb-3">Services</h2>
                <p class="text-secondary mb-0">Healthcare, transport, utilities.</p>
                <i class="fas fa-arrow-right fs-4 mt-4 text-primary"></i>
            </a>
        </div>
        <div class="col-md-6 col-lg-4">
            <a href="events.html" class="d-block text-decoration-none bg-light border text-dark p-5 h-100 group">
                <h2 class="font-serif fs-2 mb-3">Events</h2>
                <p class="text-secondary mb-0">Community festivals and gatherings.</p>
                <i class="fas fa-arrow-right fs-4 mt-4 text-primary"></i>
            </a>
        </div>
        <div class="col-md-12 col-lg-4">
            <a href="notices.html" class="d-block text-decoration-none bg-dark text-white p-5 h-100 group">
                <h2 class="font-serif fs-2 mb-3">Notices</h2>
                <p class="text-secondary text-light mb-0">Official updates and announcements.</p>
                <i class="fas fa-arrow-right fs-4 mt-4 text-primary"></i>
            </a>
        </div>
      </div>
    </div>
  </section>
`;
generatePage('explore.html', 'Explore', exploreContent);


// ----------------------------------------------------
// DYNAMIC TEMPLATE PAGES (Listing Pages)
// ----------------------------------------------------
const pageDefinitions = [
    { file: 'businesses.html', title: 'Local Businesses', script: 'businesses.js', desc: 'Find shops, restaurants and commerce.' },
    { file: 'services.html', title: 'Essential Services', script: 'services.js', desc: 'Healthcare, transport, repair & more.' },
    { file: 'places.html', title: 'Important Places', script: 'places.js', desc: 'Schools, temples, health centres.' },
    { file: 'events.html', title: 'Community Events', script: 'events.js', desc: 'Festivals and gatherings.' },
    { file: 'notices.html', title: 'Village Notices', script: 'notices.js', desc: 'Official updates and announcements.' },
    { file: 'jobs.html', title: 'Local Jobs', script: 'jobs.js', desc: 'Find local employment opportunities.' },
    { file: 'facilities.html', title: 'Village Facilities', script: 'facilities.js', desc: 'Public infrastructure and amenities.' },
    { file: 'community.html', title: 'Community Updates', script: 'community.js', desc: 'Local stories and updates.' }
];

pageDefinitions.forEach(p => {
    const content = `
    <section class="py-5 bg-light border-bottom">
        <div class="container">
            <h1 class="font-serif display-5 fw-bold text-dark mb-2">${p.title}</h1>
            <p class="lead text-secondary">${p.desc}</p>
        </div>
    </section>
    <section class="py-5 bg-offwhite min-vh-100">
        <div class="container" id="data-container">
             <div class="text-center py-5"><div class="spinner-border text-primary" role="status"></div></div>
        </div>
    </section>
    `;
    generatePage(p.file, p.title, content, p.script);
});

// DETAIL PAGES
['business-details.html', 'place-details.html', 'event-details.html', 'notice-details.html', 'job-details.html'].forEach(page => {
    const title = page.split('-')[0].charAt(0).toUpperCase() + page.split('-')[0].slice(1) + ' Details';
    const content = `
    <section class="py-section-md bg-white min-vh-100">
        <div class="container" id="detail-container">
             <div class="text-center py-5"><div class="spinner-border text-primary" role="status"></div></div>
        </div>
    </section>
    `;
    generatePage(page, title, content, 'details.js'); // Shared detail script
});


// ----------------------------------------------------
// STATIC / SEMI-DYNAMIC INFO PAGES
// ----------------------------------------------------
['village.html', 'governance.html', 'education.html', 'health.html', 'transport.html', 'agriculture.html'].forEach(page => {
    const title = page.charAt(0).toUpperCase() + page.slice(1).replace('.html', '');
    const content = `
    <section class="py-5 bg-primary text-white">
        <div class="container">
            <h1 class="font-serif display-4 fw-bold mb-0">${title}</h1>
        </div>
    </section>
    <section class="py-section-lg bg-white min-vh-100">
        <div class="container">
             <div class="row">
                <div class="col-lg-8" id="info-content">
                    <p class="lead text-muted">Loading ${title} information...</p>
                </div>
                <div class="col-lg-3 offset-lg-1 border-start ps-lg-4">
                    <h5 class="font-serif mb-4">Related Links</h5>
                    <ul class="list-unstyled">
                        <li class="mb-2"><a href="businesses.html" class="text-decoration-none text-secondary">Local Businesses</a></li>
                        <li class="mb-2"><a href="services.html" class="text-decoration-none text-secondary">Essential Services</a></li>
                        <li class="mb-2"><a href="emergency.html" class="text-decoration-none text-danger fw-bold">Emergency Contacts</a></li>
                    </ul>
                </div>
             </div>
        </div>
    </section>
    `;
    generatePage(page, title, content, 'info.js'); // Shared script for info pages to fetch dynamic bits if needed
});

// SEARCH PAGE
const searchContent = `
  <section class="py-5 bg-dark text-white">
    <div class="container">
      <form action="search.html" method="GET" class="d-flex max-w-700">
        <input type="text" name="q" id="searchInput" class="form-control form-control-lg border-0 rounded-0 px-4" placeholder="Search...">
        <button type="submit" class="btn btn-primary rounded-0 px-4 fw-bold">Search</button>
      </form>
    </div>
  </section>
  <section class="py-5 bg-offwhite min-vh-100">
    <div class="container">
      <h4 class="font-serif mb-4 text-dark" id="search-title">Searching...</h4>
      <div class="list-group list-group-flush shadow-sm" id="search-results">
        <div class="text-center py-5"><div class="spinner-border text-primary" role="status"></div></div>
      </div>
    </div>
  </section>
`;
generatePage('search.html', 'Search', searchContent, 'search.js');

// EMERGENCY PAGE
const emergencyContent = `
  <section class="py-5 bg-danger text-white border-bottom border-dark">
    <div class="container text-center">
      <i class="fas fa-exclamation-triangle fs-1 mb-3"></i>
      <h1 class="font-serif display-4 fw-bold mb-3">Emergency Contacts</h1>
      <p class="lead text-white-50 max-w-700 mx-auto mb-0">Immediate assistance when every second matters.</p>
    </div>
  </section>
  <section class="py-section-md bg-dark min-vh-100">
    <div class="container">
      <div class="row g-4 justify-content-center" id="emergency-container">
        <!-- JS Injected -->
      </div>
    </div>
  </section>
`;
generatePage('emergency.html', 'Emergency', emergencyContent, 'emergency.js');

// COMPLAINTS PAGE
const complaintsContent = `
  <section class="py-5 bg-light border-bottom">
    <div class="container text-center">
      <h1 class="font-serif display-4 fw-bold text-dark mb-3">Submit a Complaint</h1>
      <p class="lead text-secondary max-w-700 mx-auto mb-0">Help us keep the village maintained by reporting issues.</p>
    </div>
  </section>
  <section class="py-section-lg bg-white min-vh-100">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-lg-7">
          <div id="complaint-msg"></div>
          <form id="complaint-form" class="bg-offwhite p-5 border shadow-sm">
            <div class="mb-4">
              <label class="form-label fw-bold text-dark text-uppercase tracking-wider small">Subject</label>
              <input type="text" class="form-control form-control-lg rounded-0 border-secondary" id="subject" required>
            </div>
            <div class="mb-4">
              <label class="form-label fw-bold text-dark text-uppercase tracking-wider small">Description</label>
              <textarea class="form-control rounded-0 border-secondary" id="description" rows="5" required></textarea>
            </div>
            <button type="submit" class="btn btn-dark btn-lg w-100 rounded-0 fw-bold tracking-wider text-uppercase py-3">Submit Report</button>
          </form>
        </div>
      </div>
    </div>
  </section>
`;
generatePage('complaints.html', 'Complaints', complaintsContent, 'complaints.js');

console.log("Generated 22 HTML pages with consistent visual architecture.");
