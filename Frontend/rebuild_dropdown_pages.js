const fs = require('fs');
const path = require('path');
const dir = 'e:/websites/VillageLink/Frontend';

const navbar = `  <nav class="navbar navbar-expand-lg sticky-top premium-nav bg-white shadow-sm">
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
            <a class="nav-link px-3 dropdown-toggle active" href="#" role="button" data-bs-toggle="dropdown">Village</a>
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
  </nav>`;

const footer = `  <footer class="bg-dark text-light py-5 mt-auto">
    <div class="container py-4">
      <div class="row border-bottom border-secondary pb-5 mb-4">
        <div class="col-lg-4 mb-4 mb-lg-0">
          <h3 class="font-serif text-white mb-3">VillageLink.</h3>
          <p class="text-white-50 mb-1 fst-italic">"Your village, connected."</p>
          <p class="text-secondary mb-4" style="max-width: 300px;">VillageLink is a digital community information project created to make useful information about Vanukuru easier to discover.</p>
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
        &copy; 2026 VillageLink &mdash; Vanukuru Community Information Project
      </div>
    </div>
  </footer>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.2.3/dist/js/bootstrap.bundle.min.js"></script>
  <script src="js/api.js"></script>
  <script src="js/main.js"></script>
`;

function generateHTML(title, bodyContent, includeScripts = ['script.js']) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>VillageLink | ${title}</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Merriweather:wght@400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.2.3/dist/css/bootstrap.min.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <link rel="stylesheet" href="css/style.css">
</head>
<body class="bg-light">
${navbar}
${bodyContent}
${footer}
${includeScripts.map(s => '<script src="js/' + s + '"></script>').join('\\n')}
</body>
</html>`;
}

// 1. village.html
const villageBody = `  <header class="py-5 bg-dark text-white text-center" style="background: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url('images/village-hero.jpg') center/cover no-repeat;">
    <div class="container py-5">
      <span class="text-primary text-uppercase tracking-wider fw-bold small mb-3 d-block">VANUKURU • PENAMALURU • KRISHNA</span>
      <h1 class="display-4 font-serif fw-bold mb-3">Discover Vanukuru</h1>
      <p class="lead opacity-75 mx-auto" style="max-width: 600px;">Vanukuru is a village in Penamaluru Mandal of Krishna District, Andhra Pradesh. Located within the wider Vijayawada region, the village combines agricultural activity, local businesses, community institutions and access to nearby urban centres.</p>
    </div>
  </header>

  <div class="container py-5 min-vh-100">
    <div class="row gy-5">
      <!-- MAIN CONTENT -->
      <div class="col-lg-8 pe-lg-5">
        
        <section class="mb-5">
          <h2 class="font-serif fw-bold border-bottom pb-2 mb-4">Where Vanukuru Is</h2>
          <p class="lead text-secondary">Vanukuru is located in Penamaluru Mandal of Krishna District in Andhra Pradesh. The village lies within the wider Vijayawada region and is connected to nearby communities and urban centres.</p>
          <ul class="list-group list-group-flush mt-4">
            <li class="list-group-item bg-transparent d-flex justify-content-between align-items-center py-3">
              <span class="fw-bold text-dark">Coordinates</span>
              <span class="text-secondary">16.4407° N, 80.7369° E</span>
            </li>
            <li class="list-group-item bg-transparent d-flex justify-content-between align-items-center py-3">
              <span class="fw-bold text-dark">Elevation</span>
              <span class="text-secondary">Approximately 19 metres</span>
            </li>
            <li class="list-group-item bg-transparent d-flex justify-content-between align-items-center py-3">
              <span class="fw-bold text-dark">Area</span>
              <span class="text-secondary">876 hectares</span>
            </li>
            <li class="list-group-item bg-transparent py-3">
              <span class="fw-bold text-dark d-block mb-1">Nearby communities</span>
              <span class="text-secondary">Gosala, Edupugallu</span>
            </li>
          </ul>
        </section>

        <section class="mb-5">
          <h2 class="font-serif fw-bold border-bottom pb-2 mb-4">Life in Vanukuru</h2>
          <p class="text-secondary mb-3">Vanukuru brings together agriculture, local businesses, education, community facilities and everyday services. Its location near Vijayawada creates connections between village life and the wider urban region.</p>
          <p class="text-secondary">VillageLink brings these different parts of Vanukuru together so residents and visitors can discover useful local information from one place.</p>
        </section>

        <section class="mb-5">
          <h2 class="font-serif fw-bold border-bottom pb-2 mb-4">Work & Livelihood</h2>
          <p class="text-secondary mb-4">Vanukuru has a mixed local economy shaped by agriculture, agricultural labour, cultivation, local businesses and services. Its proximity to Vijayawada also connects residents with wider employment and commercial opportunities.</p>
          <div class="row g-3 text-center">
            <div class="col-sm-4"><div class="card border-0 bg-light p-3"><h4 class="fw-bold text-primary mb-1">3,075</h4><p class="small text-muted mb-0">Total workers</p></div></div>
            <div class="col-sm-4"><div class="card border-0 bg-light p-3"><h4 class="fw-bold text-primary mb-1">2,618</h4><p class="small text-muted mb-0">Main workers</p></div></div>
            <div class="col-sm-4"><div class="card border-0 bg-light p-3"><h4 class="fw-bold text-primary mb-1">457</h4><p class="small text-muted mb-0">Marginal workers</p></div></div>
            <div class="col-sm-6"><div class="card border-0 bg-light p-3"><h4 class="fw-bold text-primary mb-1">1,829</h4><p class="small text-muted mb-0">Agricultural labourers</p></div></div>
            <div class="col-sm-6"><div class="card border-0 bg-light p-3"><h4 class="fw-bold text-primary mb-1">164</h4><p class="small text-muted mb-0">Cultivators</p></div></div>
          </div>
          <p class="small text-muted mt-2">Census 2011 / Reference Data</p>
        </section>
        
        <section class="mb-5">
          <h2 class="font-serif fw-bold border-bottom pb-2 mb-4">Agriculture</h2>
          <p class="text-secondary mb-3">Agriculture and agricultural labour are important parts of Vanukuru's local economy and everyday life. Local agricultural services, equipment providers and related businesses support farming activities.</p>
          <a href="agriculture.html" class="btn btn-outline-primary">Explore Agriculture</a>
        </section>

        <section class="mb-5">
          <h2 class="font-serif fw-bold border-bottom pb-2 mb-4">Community Life</h2>
          <p class="text-secondary mb-3">Village life is shaped by local businesses, education, agriculture, community spaces, services and the everyday connections between residents.</p>
          <a href="community.html" class="btn btn-outline-primary">Explore Community</a>
        </section>

        <section class="mb-5">
          <h2 class="font-serif fw-bold border-bottom pb-2 mb-4">Connected to Nearby Centres</h2>
          <p class="text-secondary">Vanukuru is approximately 7 kilometres from Penamaluru Mandal headquarters and around 12 kilometres from Vijayawada, providing access to nearby urban and regional services.</p>
        </section>

        <section class="mb-5 opacity-75">
          <h4 class="font-serif fw-bold border-bottom pb-2 mb-3 fs-5">Data & References</h4>
          <p class="small text-secondary mb-0">VillageLink combines project database records with publicly available village reference information. Demographic and workforce figures shown on this page are historical reference figures and should not be interpreted as live population statistics.</p>
        </section>

      </div>
      
      <!-- SIDEBAR -->
      <div class="col-lg-4 border-start ps-lg-4">
        
        <div class="card border-0 bg-dark text-white mb-4">
          <div class="card-body p-4 rounded text-center">
            <h4 class="font-serif fw-bold mb-3">Vanukuru at a Glance</h4>
            <div class="mb-3"><span class="d-block fw-bold fs-3 text-primary">876 ha</span><span class="small text-white-50">Approximate geographical area</span></div>
            <div class="mb-3"><span class="d-block fw-bold fs-3 text-primary">6,625</span><span class="small text-white-50">Population (Census 2011 / Reference Data)</span></div>
            <div class="mb-3"><span class="d-block fw-bold fs-3 text-primary">1,862</span><span class="small text-white-50">Households (Census 2011 / Reference Data)</span></div>
            <div class="mb-3"><span class="d-block fw-bold fs-3 text-primary">19 m</span><span class="small text-white-50">Approximate elevation</span></div>
            <div class="mb-3"><span class="d-block fw-bold fs-3 text-primary">12 km</span><span class="small text-white-50">Approx. distance from Vijayawada</span></div>
            <div class="mb-3"><span class="d-block fw-bold fs-3 text-primary">7 km</span><span class="small text-white-50">Approx. distance from Penamaluru</span></div>
            <div class="mb-0"><span class="d-block fw-bold fs-3 text-primary">589506</span><span class="small text-white-50">Census Village Code</span></div>
          </div>
        </div>
        
        <div class="card border-0 bg-light mb-4">
          <div class="card-body p-4 rounded">
            <h4 class="font-serif fw-bold mb-4">Population & Households</h4>
            <p class="small text-muted text-uppercase tracking-wider mb-4 border-bottom border-secondary pb-2">Census 2011 / Reference Data</p>
            
            <div class="mb-2 d-flex justify-content-between"><span>Total Population:</span><span class="fw-bold">6,625</span></div>
            <div class="mb-2 d-flex justify-content-between"><span>Male:</span><span class="fw-bold">3,190</span></div>
            <div class="mb-2 d-flex justify-content-between"><span>Female:</span><span class="fw-bold">3,435</span></div>
            <div class="mb-2 d-flex justify-content-between"><span>Households:</span><span class="fw-bold">1,862</span></div>
            <div class="mb-2 d-flex justify-content-between"><span>Sex Ratio:</span><span class="fw-bold text-end">1,077 females<br>per 1,000 males</span></div>
            <div class="mb-2 d-flex justify-content-between mt-3 pt-3 border-top"><span>Children aged 0-6:</span><span class="fw-bold">593</span></div>
            <div class="mb-2 d-flex justify-content-between mt-3 pt-3 border-top"><span>Literacy:</span><span class="fw-bold">72.93%</span></div>
            <div class="mb-2 d-flex justify-content-between"><span>Male Literacy:</span><span class="fw-bold">76.58%</span></div>
            <div class="mb-0 d-flex justify-content-between"><span>Female Literacy:</span><span class="fw-bold">69.51%</span></div>
          </div>
        </div>

      </div>
    </div>
  </div>`;
fs.writeFileSync(path.join(dir, 'village.html'), generateHTML("ABOUT VANUKURU", villageBody));

// 2. facilities.html
const facilitiesBody = `  <header class="py-5 bg-dark text-white text-center" style="background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.7)), url('images/village places.avif') center/cover no-repeat;">
    <div class="container py-5">
      <h1 class="display-4 font-serif fw-bold mb-3">Facilities in Vanukuru</h1>
      <p class="lead opacity-75 mx-auto" style="max-width: 600px;">Find facilities that support education, healthcare, public services, transport and community life across Vanukuru.</p>
    </div>
  </header>

  <div class="container py-5 min-vh-100">
    <div class="row mb-5">
      <div class="col-md-4 mb-4">
        <h5 class="fw-bold"><i class="fas fa-heartbeat text-primary me-2"></i> Health Facilities</h5>
        <p class="text-secondary small">Healthcare and wellbeing facilities available through the local directory.</p>
      </div>
      <div class="col-md-4 mb-4">
        <h5 class="fw-bold"><i class="fas fa-book text-primary me-2"></i> Education Facilities</h5>
        <p class="text-secondary small">Schools, learning spaces and educational facilities.</p>
      </div>
      <div class="col-md-4 mb-4">
        <h5 class="fw-bold"><i class="fas fa-building text-primary me-2"></i> Public Facilities</h5>
        <p class="text-secondary small">Public offices and facilities supporting everyday community needs.</p>
      </div>
      <div class="col-md-4 mb-4">
        <h5 class="fw-bold"><i class="fas fa-users text-primary me-2"></i> Community Facilities</h5>
        <p class="text-secondary small">Spaces and facilities used for community activities.</p>
      </div>
      <div class="col-md-4 mb-4">
        <h5 class="fw-bold"><i class="fas fa-bus text-primary me-2"></i> Transport Facilities</h5>
        <p class="text-secondary small">Important transport-related facilities and points.</p>
      </div>
      <div class="col-md-4 mb-4">
        <h5 class="fw-bold"><i class="fas fa-plus-circle text-primary me-2"></i> Other Facilities</h5>
        <p class="text-secondary small">Additional facilities serving residents and visitors.</p>
      </div>
    </div>
    
    <h2 class="font-serif fw-bold border-bottom pb-2 mb-4">Available Facilities</h2>
    <div class="row g-4" id="facilities-container">
      <div class="text-center py-5 w-100"><div class="spinner-border text-primary" role="status"></div></div>
    </div>
  </div>`;
fs.writeFileSync(path.join(dir, 'facilities.html'), generateHTML("Facilities in Vanukuru", facilitiesBody, ['script.js', 'facilities_logic.js']));

// Write facilities_logic.js 
const facilitiesLogic = `
document.addEventListener('DOMContentLoaded', async () => {
    const container = document.getElementById('facilities-container');
    if(!container) return;
    
    try {
        const data = await fetchAPI('/facilities');
        if (!data || data.length === 0) {
            container.innerHTML = '<div class="alert alert-light border p-5 text-center"><p class="fs-5 text-secondary mb-2">No facilities have been added yet.</p><p class="text-muted small mb-0">Facility information will appear here as the directory grows.</p></div>';
            return;
        }
        
        container.innerHTML = data.map(f => \`
            <div class="col-md-6 col-lg-4">
                <div class="card h-100 border-0 shadow-sm hover-lift">
                    <div class="card-body p-4">
                        <span class="badge bg-secondary mb-2">\${f.category || 'Facility'}</span>
                        <h4 class="font-serif fw-bold mb-2">\${f.name}</h4>
                        <p class="text-muted small mb-3">\${f.description ? f.description.substring(0, 100) + '...' : 'No description available'}</p>
                        \${f.location ? \`<p class="small mb-1"><i class="fas fa-map-marker-alt text-primary me-2"></i>\${f.location}</p>\` : ''}
                        \${f.contact ? \`<p class="small mb-3"><i class="fas fa-phone-alt text-primary me-2"></i>\${f.contact}</p>\` : ''}
                        <a href="facility-details.html?id=\${f.id}" class="btn btn-sm btn-outline-dark mt-2">View Facility</a>
                    </div>
                </div>
            </div>
        \`).join('');
    } catch (e) {
        container.innerHTML = '<div class="alert alert-danger p-4">Error loading data. Please try again later.</div>';
    }
});
`;
fs.writeFileSync(path.join(dir, 'js', 'facilities_logic.js'), facilitiesLogic);

// 3. governance.html
const governanceBody = `  <header class="py-5 bg-dark text-white text-center" style="background: linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.8)), url('images/about_village.jpg') center/cover no-repeat;">
    <div class="container py-5">
      <h1 class="display-4 font-serif fw-bold mb-3">Governance & Administration</h1>
      <p class="lead opacity-75 mx-auto" style="max-width: 600px;">Learn how Vanukuru connects with the local Panchayati Raj and wider administrative system.</p>
    </div>
  </header>

  <div class="container py-5 min-vh-100">
    <div class="row gy-5">
      <!-- MAIN CONTENT -->
      <div class="col-lg-8 pe-lg-5">
        
        <section class="mb-5">
          <h2 class="font-serif fw-bold border-bottom pb-2 mb-4">Village Governance</h2>
          <p class="lead text-secondary mb-4">Vanukuru functions within the Panchayati Raj framework and connects with the wider administrative structure of Penamaluru Mandal and Krishna District.</p>
          <ul class="list-group list-group-flush mb-4">
            <li class="list-group-item bg-transparent d-flex justify-content-between align-items-center py-3">
              <span class="fw-bold text-dark fs-5">Gram Panchayat</span>
            </li>
            <li class="list-group-item bg-transparent d-flex justify-content-between align-items-center py-3">
              <span class="fw-bold text-dark fs-5">Panchayat Secretary</span>
            </li>
            <li class="list-group-item bg-transparent d-flex justify-content-between align-items-center py-3">
              <span class="fw-bold text-dark fs-5">Penamaluru Mandal</span>
            </li>
            <li class="list-group-item bg-transparent d-flex justify-content-between align-items-center py-3">
              <span class="fw-bold text-dark fs-5">Krishna District Administration</span>
            </li>
          </ul>
        </section>

        <section class="mb-5">
          <h2 class="font-serif fw-bold border-bottom pb-2 mb-4">Village Secretariats</h2>
          <p class="text-secondary mb-4">Reference information identifies two Sachivalayam centres associated with Vanukuru.</p>
          
          <div class="row g-4 mt-2">
            <div class="col-md-6">
              <div class="card h-100 border-0 bg-light p-4">
                <h5 class="fw-bold mb-3"><i class="fas fa-building text-primary me-2"></i> Vanukuru-1 Sachivalayam</h5>
                <p class="text-secondary mb-1">Code: <span class="fw-bold text-dark">10690554</span></p>
              </div>
            </div>
            <div class="col-md-6">
              <div class="card h-100 border-0 bg-light p-4">
                <h5 class="fw-bold mb-3"><i class="fas fa-building text-primary me-2"></i> Vanukuru-2 Sachivalayam</h5>
                <p class="text-secondary mb-1">Code: <span class="fw-bold text-dark">10690555</span></p>
              </div>
            </div>
          </div>
        </section>

        <section class="mb-5">
          <h2 class="font-serif fw-bold border-bottom pb-2 mb-4">Administrative Structure</h2>
          <div class="bg-light p-5 text-center rounded border">
            <h4 class="fw-bold text-primary mb-3">Vanukuru</h4>
            <i class="fas fa-arrow-down text-muted mb-3"></i>
            <h5 class="fw-bold text-secondary mb-3">Gram Panchayat</h5>
            <i class="fas fa-arrow-down text-muted mb-3"></i>
            <h5 class="fw-bold text-secondary mb-3">Penamaluru Mandal</h5>
            <i class="fas fa-arrow-down text-muted mb-3"></i>
            <h5 class="fw-bold text-secondary mb-0">Krishna District</h5>
          </div>
        </section>

      </div>
      
      <!-- SIDEBAR -->
      <div class="col-lg-4 border-start ps-lg-4">
        <div class="card border-0 bg-dark text-white mb-5">
          <div class="card-body p-4 rounded">
            <h5 class="font-serif fw-bold mb-4">Village Information</h5>
            <div class="mb-3">
              <span class="d-block small text-white-50 text-uppercase tracking-wider">Census Village Code</span>
              <span class="fw-bold fs-5">589506</span>
            </div>
            <div class="mb-0">
              <span class="d-block small text-white-50 text-uppercase tracking-wider">Postal PIN</span>
              <span class="fw-bold fs-5">521151</span>
            </div>
          </div>
        </div>
        
        <div class="card border-0 bg-light mb-4">
          <div class="card-body p-4 rounded">
            <h5 class="font-serif fw-bold mb-3">Political Representation</h5>
            <p class="text-secondary small mb-0">Vanukuru falls within the Penamaluru Assembly Constituency and the Machilipatnam Parliamentary Constituency.</p>
          </div>
        </div>

      </div>
    </div>
  </div>`;
fs.writeFileSync(path.join(dir, 'governance.html'), generateHTML("Governance & Administration", governanceBody));

// 4. education.html
const educationBody = `  <header class="py-5 bg-dark text-white text-center" style="background: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url('images/schools.jpg') center/cover no-repeat;">
    <div class="container py-5">
      <h1 class="display-4 font-serif fw-bold mb-3">Education in Vanukuru</h1>
      <p class="lead opacity-75 mx-auto" style="max-width: 600px;">Education plays an important role in the development of Vanukuru and its surrounding communities.</p>
    </div>
  </header>

  <div class="container py-5 min-vh-100">
    
    <div class="row align-items-center mb-5 pb-4 border-bottom">
        <div class="col-lg-6 mb-4 mb-lg-0 pe-lg-5">
            <h2 class="font-serif fw-bold mb-3">Learning in Vanukuru</h2>
            <p class="text-secondary lead">Schools, learning spaces and educational facilities help support learning opportunities for children and young people in the community.</p>
        </div>
        <div class="col-lg-6">
            <h2 class="font-serif fw-bold mb-3">Education and Community</h2>
            <p class="text-secondary lead">Education connects with many parts of village life, from families and community activities to future employment and opportunities.</p>
            <a href="facilities.html" class="btn btn-outline-primary mt-2">Explore Facilities</a>
        </div>
    </div>

    <h2 class="font-serif fw-bold border-bottom pb-2 mb-4">Schools & Educational Institutions</h2>
    <div class="row g-4" id="education-container">
      <div class="text-center py-5 w-100"><div class="spinner-border text-primary" role="status"></div></div>
    </div>
  </div>`;
fs.writeFileSync(path.join(dir, 'education.html'), generateHTML("Education in Vanukuru", educationBody, ['script.js', 'education_logic.js']));

const educationLogic = `
document.addEventListener('DOMContentLoaded', async () => {
    const container = document.getElementById('education-container');
    if(!container) return;
    
    try {
        const data = await fetchAPI('/education');
        if (!data || data.length === 0) {
            container.innerHTML = '<div class="alert alert-light border p-5 text-center"><p class="fs-5 text-secondary mb-0">No education records have been added yet.</p></div>';
            return;
        }
        
        container.innerHTML = data.map(f => \`
            <div class="col-md-6 col-lg-4">
                <div class="card h-100 border-0 shadow-sm hover-lift">
                    <div class="card-body p-4">
                        <span class="badge bg-info text-dark mb-2">\${f.type || f.category || 'Education'}</span>
                        <h4 class="font-serif fw-bold mb-2">\${f.name || f.institution_name}</h4>
                        \${f.location || f.address ? \`<p class="small mb-2"><i class="fas fa-map-marker-alt text-primary me-2"></i>\${f.location || f.address}</p>\` : ''}
                        <p class="text-muted small mb-3">\${f.description ? f.description : 'No description available'}</p>
                        \${f.contact || f.phone ? \`<p class="small fw-bold mb-0"><i class="fas fa-phone-alt text-primary me-2"></i>\${f.contact || f.phone}</p>\` : ''}
                    </div>
                </div>
            </div>
        \`).join('');
    } catch (e) {
        container.innerHTML = '<div class="alert alert-danger p-4">Error loading data. Please try again later.</div>';
    }
});
`;
fs.writeFileSync(path.join(dir, 'js', 'education_logic.js'), educationLogic);


// 5. health.html
const healthBody = `  <header class="py-5 bg-dark text-white text-center" style="background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.7)), url('images/health_demo.jpg') center/cover no-repeat;">
    <div class="container py-5">
      <h1 class="display-4 font-serif fw-bold mb-3">Health & Healthcare</h1>
      <p class="lead opacity-75 mx-auto" style="max-width: 600px;">Find healthcare facilities, medical services and important health-related contacts available through the VillageLink directory.</p>
    </div>
  </header>

  <div class="container py-5 min-vh-100">
    <div class="row gy-5">
      <!-- MAIN CONTENT -->
      <div class="col-lg-8 pe-lg-5">
        
        <section class="mb-5">
          <h2 class="font-serif fw-bold border-bottom pb-2 mb-4">Healthcare Facilities</h2>
          <div id="health-facilities-container" class="row g-4">
             <div class="text-center py-5 w-100"><div class="spinner-border text-primary" role="status"></div></div>
          </div>
        </section>

        <section class="mb-5">
          <h2 class="font-serif fw-bold border-bottom pb-2 mb-4">Medical Services</h2>
          <div id="health-services-container" class="row g-4">
             <div class="text-center py-5 w-100"><div class="spinner-border text-primary" role="status"></div></div>
          </div>
        </section>

      </div>
      
      <!-- SIDEBAR -->
      <div class="col-lg-4 border-start ps-lg-4">
        
        <div class="card border-0 bg-danger text-white mb-4 shadow">
          <div class="card-body p-4 rounded">
            <h4 class="font-serif fw-bold mb-3"><i class="fas fa-exclamation-circle me-2"></i>Emergency Information</h4>
            <p class="small text-white-75 mb-4">For urgent situations, use the emergency directory to find available emergency contacts quickly.</p>
            <a href="emergency.html" class="btn btn-light text-danger fw-bold w-100 py-2">Emergency Contacts</a>
          </div>
        </div>

        <h5 class="font-serif mb-4 mt-5">Important Contacts</h5>
        <div id="health-emergency-container">
            <p class="text-muted small">Loading contacts...</p>
        </div>

      </div>
    </div>
  </div>`;
fs.writeFileSync(path.join(dir, 'health.html'), generateHTML("Health & Healthcare", healthBody, ['script.js', 'health_logic.js']));

const healthLogic = `
document.addEventListener('DOMContentLoaded', async () => {
    // 1. Facilities
    const facContainer = document.getElementById('health-facilities-container');
    if(facContainer) {
        try {
            const data = await fetchAPI('/facilities');
            if(data) {
                const healthData = data.filter(d => d.category && d.category.toLowerCase().includes('health'));
                if (healthData.length === 0) {
                    facContainer.innerHTML = '<div class="col-12"><div class="alert alert-light border p-4 text-center"><p class="text-secondary mb-0">No healthcare records have been added yet.</p></div></div>';
                } else {
                    facContainer.innerHTML = healthData.map(f => \`
                        <div class="col-md-6">
                            <div class="card h-100 border-0 shadow-sm">
                                <div class="card-body p-4">
                                    <h5 class="fw-bold mb-2">\${f.name}</h5>
                                    <p class="text-muted small mb-3">\${f.description || 'No description available'}</p>
                                    \${f.location ? \`<p class="small mb-1"><i class="fas fa-map-marker-alt text-primary me-2"></i>\${f.location}</p>\` : ''}
                                    \${f.contact ? \`<p class="small mb-0"><i class="fas fa-phone-alt text-primary me-2"></i>\${f.contact}</p>\` : ''}
                                </div>
                            </div>
                        </div>
                    \`).join('');
                }
            }
        } catch(e) {}
    }

    // 2. Services
    const servContainer = document.getElementById('health-services-container');
    if(servContainer) {
        try {
            const data = await fetchAPI('/services');
            if(data) {
                const healthData = data.filter(d => d.category && (d.category.toLowerCase().includes('health') || d.category.toLowerCase().includes('medical')));
                if (healthData.length === 0) {
                    servContainer.innerHTML = '<div class="col-12"><div class="alert alert-light border p-4 text-center"><p class="text-secondary mb-0">No healthcare records have been added yet.</p></div></div>';
                } else {
                    servContainer.innerHTML = healthData.map(f => \`
                        <div class="col-md-6">
                            <div class="card h-100 border-0 shadow-sm">
                                <div class="card-body p-4">
                                    <h5 class="fw-bold mb-2">\${f.name}</h5>
                                    \${f.provider ? \`<p class="text-primary small fw-bold mb-2">\${f.provider}</p>\` : ''}
                                    <p class="text-muted small mb-0">\${f.description || 'No description available'}</p>
                                </div>
                            </div>
                        </div>
                    \`).join('');
                }
            }
        } catch(e) {}
    }
    
    // 3. Emergency Contacts
    const emContainer = document.getElementById('health-emergency-container');
    if(emContainer) {
        try {
            const data = await fetchAPI('/emergency-contacts');
            if(data && data.length > 0) {
                const healthData = data.filter(d => d.type && d.type.toLowerCase().includes('health') || d.type.toLowerCase().includes('hospital') || d.type.toLowerCase().includes('ambulance'));
                
                const list = healthData.length > 0 ? healthData : data.slice(0,3);
                
                emContainer.innerHTML = list.map(f => \`
                    <div class="card border-0 bg-light mb-3">
                        <div class="card-body p-3">
                            <h6 class="fw-bold mb-1">\${f.name}</h6>
                            <p class="small text-muted mb-2">\${f.type}</p>
                            <a href="tel:\${f.phone}" class="btn btn-sm btn-outline-primary fw-bold w-100">CALL NOW</a>
                        </div>
                    </div>
                \`).join('');
            } else {
                emContainer.innerHTML = '<p class="text-muted small">No emergency contacts listed.</p>';
            }
        } catch(e) {}
    }
});
`;
fs.writeFileSync(path.join(dir, 'js', 'health_logic.js'), healthLogic);


// 6. transport.html
const transportBody = `  <header class="py-5 bg-dark text-white text-center" style="background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.7)), url('images/village services.jpg') center/cover no-repeat;">
    <div class="container py-5">
      <h1 class="display-4 font-serif fw-bold mb-3">Transport & Connectivity</h1>
      <p class="lead opacity-75 mx-auto" style="max-width: 600px;">Vanukuru's location near Penamaluru and Vijayawada connects the village with nearby urban and regional destinations.</p>
    </div>
  </header>

  <div class="container py-5 min-vh-100">
    <div class="row mb-5 pb-5 border-bottom align-items-center">
      <div class="col-lg-6 mb-4 mb-lg-0">
        <h2 class="font-serif fw-bold mb-4">Connected to Nearby Centres</h2>
        <p class="lead text-secondary">Vanukuru is approximately 7 kilometres from Penamaluru Mandal headquarters and around 12 kilometres from Vijayawada.</p>
      </div>
      <div class="col-lg-6">
        <div class="row g-3">
          <div class="col-6">
            <div class="card border-0 bg-primary text-white p-4 h-100 text-center">
              <i class="fas fa-map-marker-alt fs-2 mb-3 opacity-75"></i>
              <h3 class="fw-bold mb-1">~7 km</h3>
              <p class="small mb-0 text-white-75">to Penamaluru</p>
            </div>
          </div>
          <div class="col-6">
            <div class="card border-0 bg-dark text-white p-4 h-100 text-center">
              <i class="fas fa-city fs-2 mb-3 opacity-75"></i>
              <h3 class="fw-bold mb-1">~12 km</h3>
              <p class="small mb-0 text-white-75">to Vijayawada</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="row gy-5">
      <div class="col-lg-8 pe-lg-5">
        <section class="mb-5">
          <h2 class="font-serif fw-bold border-bottom pb-2 mb-4">Getting Around</h2>
          <p class="lead text-secondary">Local roads and transport connections help residents travel between the village, nearby communities and larger urban centres.</p>
        </section>

        <section class="mb-5">
          <h2 class="font-serif fw-bold border-bottom pb-2 mb-4">Important Transport Points</h2>
          <div id="transport-places-container" class="row g-4">
             <div class="text-center py-4 w-100"><div class="spinner-border text-primary" role="status"></div></div>
          </div>
        </section>
      </div>
      
      <div class="col-lg-4 border-start ps-lg-4">
        <h4 class="font-serif fw-bold border-bottom pb-2 mb-4">Transport Services</h4>
        <div id="transport-services-container">
            <p class="text-muted small">Loading services...</p>
        </div>
      </div>
    </div>
  </div>`;
fs.writeFileSync(path.join(dir, 'transport.html'), generateHTML("Transport & Connectivity", transportBody, ['script.js', 'transport_logic.js']));

const transportLogic = `
document.addEventListener('DOMContentLoaded', async () => {
    // 1. Places/Facilities
    const placContainer = document.getElementById('transport-places-container');
    if(placContainer) {
        try {
            const data = await fetchAPI('/places');
            if(data) {
                const tData = data.filter(d => d.category && (d.category.toLowerCase().includes('transport') || d.category.toLowerCase().includes('bus')));
                if (tData.length === 0) {
                    placContainer.innerHTML = '<div class="col-12"><div class="alert alert-light border p-4 text-center"><p class="text-secondary mb-0">No transport facilities have been added yet.</p></div></div>';
                } else {
                    placContainer.innerHTML = tData.map(f => \`
                        <div class="col-md-6">
                            <div class="card h-100 border-0 shadow-sm bg-light">
                                <div class="card-body p-4">
                                    <h5 class="fw-bold mb-2"><i class="fas fa-bus text-primary me-2"></i>\${f.name}</h5>
                                    \${f.location ? \`<p class="small text-secondary mb-0">\${f.location}</p>\` : ''}
                                </div>
                            </div>
                        </div>
                    \`).join('');
                }
            }
        } catch(e) {}
    }

    // 2. Services
    const servContainer = document.getElementById('transport-services-container');
    if(servContainer) {
        try {
            const data = await fetchAPI('/services');
            if(data) {
                const tData = data.filter(d => d.category && (d.category.toLowerCase().includes('transport') || d.category.toLowerCase().includes('travel') || d.category.toLowerCase().includes('auto')));
                if (tData.length === 0) {
                    servContainer.innerHTML = '<div class="alert alert-light border p-4 text-center"><p class="text-secondary small mb-0">No transport services have been added yet.</p></div>';
                } else {
                    servContainer.innerHTML = tData.map(f => \`
                        <div class="card border-0 border-bottom mb-3 pb-3 rounded-0 bg-transparent">
                            <div class="card-body p-0">
                                <h6 class="fw-bold mb-1">\${f.name}</h6>
                                \${f.contact ? \`<p class="small text-primary fw-bold mb-0">\${f.contact}</p>\` : ''}
                            </div>
                        </div>
                    \`).join('');
                }
            }
        } catch(e) {}
    }
});
`;
fs.writeFileSync(path.join(dir, 'js', 'transport_logic.js'), transportLogic);

// 7. agriculture.html
const agricultureBody = `  <header class="py-5 bg-dark text-white text-center" style="background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('images/about_village.jpg') center/cover no-repeat;">
    <div class="container py-5">
      <h1 class="display-4 font-serif fw-bold mb-3">Agriculture in Vanukuru</h1>
      <p class="lead opacity-75 mx-auto" style="max-width: 600px;">Agriculture and agricultural labour form an important part of Vanukuru's economic and social life.</p>
    </div>
  </header>

  <div class="container py-5 min-vh-100">
    <div class="row gy-5">
      <!-- MAIN CONTENT -->
      <div class="col-lg-8 pe-lg-5">
        
        <section class="mb-5">
          <h2 class="font-serif fw-bold border-bottom pb-2 mb-4">Agriculture & Livelihood</h2>
          <p class="lead text-secondary">Vanukuru's local economy includes cultivation, agricultural labour and services that support farming activities. Agriculture also connects with local businesses, equipment repair and other village services.</p>
        </section>

        <section class="mb-5">
          <h2 class="font-serif fw-bold border-bottom pb-2 mb-4">Agricultural Workforce</h2>
          <p class="small text-muted text-uppercase tracking-wider fw-bold mb-4">Census 2011 / Reference Data</p>
          <div class="row g-4 text-center mt-1">
            <div class="col-sm-4">
              <div class="card border-0 bg-light p-4 h-100">
                <h3 class="fw-bold text-success">1,829</h3>
                <p class="text-secondary small text-uppercase tracking-wider mb-0">Agricultural Labourers</p>
              </div>
            </div>
            <div class="col-sm-4">
              <div class="card border-0 bg-light p-4 h-100">
                <h3 class="fw-bold text-success">164</h3>
                <p class="text-secondary small text-uppercase tracking-wider mb-0">Cultivators</p>
              </div>
            </div>
            <div class="col-sm-4">
              <div class="card border-0 bg-light p-4 h-100">
                <h3 class="fw-bold text-success">3,075</h3>
                <p class="text-secondary small text-uppercase tracking-wider mb-0">Total Workers</p>
              </div>
            </div>
          </div>
        </section>

        <section class="mb-5">
          <h2 class="font-serif fw-bold border-bottom pb-2 mb-4">Local Agricultural Businesses</h2>
          <div id="agri-businesses-container" class="row g-4">
            <div class="text-center py-4 w-100"><div class="spinner-border text-primary" role="status"></div></div>
          </div>
        </section>
        
        <section class="mb-5">
          <h2 class="font-serif fw-bold border-bottom pb-2 mb-4">Equipment & Tractor Services</h2>
          <div id="agri-equipment-container" class="row g-4">
             <!-- Populated dynamically via JS -->
          </div>
        </section>

      </div>
      
      <!-- SIDEBAR -->
      <div class="col-lg-4 border-start ps-lg-4">
        <h4 class="font-serif fw-bold border-bottom pb-2 mb-4">Agricultural Services</h4>
        <div id="agri-services-container" class="mb-5">
           <p class="text-muted small">Loading services...</p>
        </div>
      </div>
    </div>
  </div>`;
fs.writeFileSync(path.join(dir, 'agriculture.html'), generateHTML("Agriculture in Vanukuru", agricultureBody, ['script.js', 'agriculture_logic.js']));

const agricultureLogic = `
document.addEventListener('DOMContentLoaded', async () => {
    // Businesses
    const busContainer = document.getElementById('agri-businesses-container');
    const equipContainer = document.getElementById('agri-equipment-container');
    
    if(busContainer) {
        try {
            const data = await fetchAPI('/businesses');
            if(data) {
                const agData = data.filter(d => d.category && d.category.toLowerCase().includes('agri'));
                if (agData.length === 0) {
                    busContainer.innerHTML = '<div class="col-12"><div class="alert alert-light border p-4 text-center"><p class="text-secondary mb-0">No agricultural businesses have been added yet.</p></div></div>';
                } else {
                    busContainer.innerHTML = agData.map(f => \`
                        <div class="col-md-6">
                            <div class="card h-100 border-0 shadow-sm">
                                <div class="card-body p-4">
                                    <h5 class="fw-bold mb-2">\${f.name}</h5>
                                    <p class="text-muted small mb-0">\${f.description || ''}</p>
                                    <a href="business-details.html?id=\${f.id}" class="btn btn-sm btn-outline-success mt-3">View</a>
                                </div>
                            </div>
                        </div>
                    \`).join('');
                }
                
                // Also check for tractor/equipment in businesses
                const eqData = data.filter(d => d.category && (d.category.toLowerCase().includes('tractor') || d.category.toLowerCase().includes('hardware')));
                if(eqData.length === 0) {
                    equipContainer.innerHTML = '<div class="col-12"><div class="alert alert-light border p-4 text-center"><p class="text-secondary mb-0">No equipment services have been added yet.</p></div></div>';
                } else {
                     equipContainer.innerHTML = eqData.map(f => \`
                        <div class="col-md-6">
                            <div class="card h-100 border-0 shadow-sm bg-light">
                                <div class="card-body p-4">
                                    <h5 class="fw-bold mb-2">\${f.name}</h5>
                                    \${f.contact ? \`<p class="small text-secondary mb-0"><i class="fas fa-phone-alt me-2"></i>\${f.contact}</p>\` : ''}
                                </div>
                            </div>
                        </div>
                    \`).join('');
                }
            }
        } catch(e) {}
    }

    // Services
    const servContainer = document.getElementById('agri-services-container');
    if(servContainer) {
        try {
            const data = await fetchAPI('/services');
            if(data) {
                const sData = data.filter(d => d.category && (d.category.toLowerCase().includes('agri') || d.category.toLowerCase().includes('tractor')));
                if (sData.length === 0) {
                    servContainer.innerHTML = '<div class="alert alert-light border p-4 text-center"><p class="text-secondary small mb-0">No agricultural services have been added yet.</p></div>';
                } else {
                    servContainer.innerHTML = sData.map(f => \`
                        <div class="card border-0 border-bottom mb-3 pb-3 rounded-0 bg-transparent">
                            <div class="card-body p-0">
                                <h6 class="fw-bold mb-1">\${f.name}</h6>
                                \${f.provider ? \`<p class="small text-muted mb-1">\${f.provider}</p>\` : ''}
                                \${f.contact ? \`<p class="small text-success fw-bold mb-0">\${f.contact}</p>\` : ''}
                            </div>
                        </div>
                    \`).join('');
                }
            }
        } catch(e) {}
    }
});
`;
fs.writeFileSync(path.join(dir, 'js', 'agriculture_logic.js'), agricultureLogic);

console.log('Update Complete');
