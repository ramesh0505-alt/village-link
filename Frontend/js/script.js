const API_BASE = "http://localhost:3001/api";

document.addEventListener("DOMContentLoaded", () => {
    const path = window.location.pathname;

    if (path.includes("index.html") || path === "/" || path === "") {
        loadHomeStats();
        
        // We pass the section ID to hide it completely if data is empty or fails
        fetchDataAndRender('/businesses', 'section-businesses', 'businesses-content', renderHomeBusiness);
        fetchDataAndRender('/services', 'section-services', 'home-services-list', renderHomeServices);
        fetchDataAndRender('/notices', 'section-notices', 'home-notices-list', renderHomeNotices);
        fetchDataAndRender('/events', 'section-events', 'home-events-container', renderHomeEvents);
        fetchDataAndRender('/jobs', 'section-jobs', 'home-jobs-list', renderHomeJobs);
        fetchDataAndRender('/emergency-contacts', 'section-emergency', 'home-emergency-list', renderHomeEmergency);
        
    } else if (path.includes("businesses.html")) {
        fetchDataAndRender('/businesses', null, 'businesses-container', renderFullBusinesses);
    } else if (path.includes("services.html")) {
        fetchDataAndRender('/services', null, 'services-container', renderFullServices);
    } else if (path.includes("events.html")) {
        fetchDataAndRender('/events', null, 'events-container', renderFullEvents);
    } else if (path.includes("notices.html")) {
        fetchDataAndRender('/notices', null, 'notices-container', renderFullNotices);
    } else if (path.includes("jobs.html")) {
        fetchDataAndRender('/jobs', null, 'jobs-container', renderFullJobs);
    } else if (path.includes("emergency.html")) {
        fetchDataAndRender('/emergency-contacts', null, 'emergency-container', renderFullEmergency);
    } else if (path.includes("village.html")) {
        fetchDataAndRender('/village', null, 'village-container', renderFullVillage);
    }
});

// ==========================================
// CORE FETCH WRAPPER
// ==========================================

async function fetchDataAndRender(endpoint, sectionId, containerId, renderCallback) {
    const container = document.getElementById(containerId);
    const section = sectionId ? document.getElementById(sectionId) : null;
    
    if (!container) return;
    
    // Loading State
    if (!sectionId) {
        // Only show loading if it's a dedicated page
        container.innerHTML = '<div class="text-center py-5"><p class="text-muted">Loading...</p></div>';
    }

    try {
        const response = await fetch(API_BASE + endpoint);
        
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        
        const data = await response.json();
        
        if (data && data.length > 0) {
            // Success
            if (section) section.style.display = 'block';
            container.innerHTML = '';
            renderCallback(data, container);
        } else {
            // Empty
            if (section) {
                // If on homepage, completely hide the section
                section.style.display = 'none';
            } else {
                container.innerHTML = '<div class="alert alert-light border text-center py-5">No records found at this time.</div>';
            }
        }
    } catch (error) {
        console.error(`Error fetching ${endpoint}:`, error);
        // Error
        if (section) {
            // If on homepage, hide the section on error
            section.style.display = 'none';
        } else {
            container.innerHTML = '<div class="alert alert-danger text-center">Unable to load data. Please ensure the backend is running.</div>';
        }
    }
}

// ==========================================
// HOMEPAGE RENDERS
// ==========================================

async function loadHomeStats() {
    const statsContent = document.getElementById('stats-content');
    if (!statsContent) return;

    try {
        const [resVillage, resBiz, resSrv, resEvt] = await Promise.all([
            fetch(API_BASE + '/village'),
            fetch(API_BASE + '/businesses'),
            fetch(API_BASE + '/services'),
            fetch(API_BASE + '/events')
        ]);

        if (!resVillage.ok || !resBiz.ok || !resSrv.ok || !resEvt.ok) {
            throw new Error("One or more stats APIs failed");
        }

        const village = await resVillage.json();
        const businesses = await resBiz.json();
        const services = await resSrv.json();
        const events = await resEvt.json();

        statsContent.innerHTML = `
            <div class="row">
                <div class="col-6 col-md-3 mb-4 mb-md-0">
                  <div class="h1 font-serif mb-2">${village[0] ? village[0].population.toLocaleString() : 'N/A'}</div>
                  <span class="text-uppercase tracking-wider small">Population</span>
                </div>
                <div class="col-6 col-md-3 mb-4 mb-md-0">
                  <div class="h1 font-serif mb-2">${businesses.length}</div>
                  <span class="text-uppercase tracking-wider small">Businesses</span>
                </div>
                <div class="col-6 col-md-3">
                  <div class="h1 font-serif mb-2">${services.length}</div>
                  <span class="text-uppercase tracking-wider small">Services</span>
                </div>
                <div class="col-6 col-md-3">
                  <div class="h1 font-serif mb-2">${events.length}</div>
                  <span class="text-uppercase tracking-wider small">Events</span>
                </div>
            </div>
        `;
    } catch (error) {
        console.error("Error loading stats:", error);
        statsContent.innerHTML = '<p class="text-white-50 my-3">Village statistics are currently unavailable.</p>';
    }
}

function renderHomeBusiness(data, container) {
    const featured = data[0];
    
    let html = `
        <div class="row align-items-center mb-5">
            <div class="col-lg-7 pr-lg-5 mb-4 mb-lg-0">
                <img src="images/health_demo.jpg" alt="Featured Business" class="img-fluid w-100" style="height: 400px; object-fit: cover;">
            </div>
            <div class="col-lg-5">
                <span class="eyebrow text-primary mb-2 d-block">Featured Local Business</span>
                <h3 class="font-serif mb-2">${featured.name}</h3>
                <span class="text-muted d-block mb-4 tracking-wider text-uppercase small">${featured.category}</span>
                <p class="text-muted mb-4">${featured.description}</p>
                <div class="mb-4 border-left pl-3 py-2 border-dark">
                    <p class="mb-1 small"><strong>Location:</strong> ${featured.address}</p>
                    <p class="mb-0 small"><strong>Phone:</strong> ${featured.phone}</p>
                </div>
                <a href="businesses.html" class="btn btn-outline-dark px-4 py-2">View Business</a>
            </div>
        </div>
    `;

    if (data.length > 1) {
        html += '<div class="row border-top pt-4">';
        data.slice(1, 4).forEach(item => {
            html += `
                <div class="col-md-4 mb-3 mb-md-0">
                    <div class="d-flex align-items-center">
                        <div class="bg-light p-3 mr-3"><i class="fas fa-store text-muted"></i></div>
                        <div>
                            <h6 class="mb-1 font-weight-bold">${item.name}</h6>
                            <span class="small text-muted">${item.category}</span>
                        </div>
                    </div>
                </div>
            `;
        });
        html += '</div>';
    }
    
    container.innerHTML = html;
}

function renderHomeServices(data, container) {
    let html = '';
    data.slice(0, 5).forEach(item => {
        html += `
            <a href="services.html" class="service-row text-decoration-none text-dark">
                <div>
                    <h5 class="font-serif mb-1">${item.name}</h5>
                    <p class="text-muted small mb-0">${item.description}</p>
                </div>
                <div class="text-primary mt-2"><i class="fas fa-arrow-right"></i></div>
            </a>
        `;
    });
    container.innerHTML = html;
}

function renderHomeNotices(data, container) {
    let html = '';
    data.slice(0, 3).forEach(item => {
        const date = new Date(item.notice_date).toLocaleDateString('en-IN', {month:'long', day:'numeric', year:'numeric'});
        html += `
            <a href="notices.html" class="d-block text-decoration-none text-dark border-bottom border-light pb-4 mb-4">
                <span class="text-muted small tracking-wider text-uppercase font-weight-bold d-block mb-1">${date}</span>
                <h4 class="font-serif mb-2">${item.title}</h4>
                <p class="text-muted mb-2">${item.description}</p>
                <span class="text-primary font-weight-bold small">Read More <i class="fas fa-arrow-right ml-1"></i></span>
            </a>
        `;
    });
    container.innerHTML = html;
}

function renderHomeEvents(data, container) {
    const main = data[0];
    const mainDate = new Date(main.event_date);
    
    let html = `
        <div class="row">
            <div class="col-lg-8 mb-4 mb-lg-0 pr-lg-4">
                <div class="position-relative">
                    <img src="images/festival_demo.jpg" class="img-fluid w-100" style="height: 400px; object-fit:cover;">
                    <div class="bg-white p-4 shadow-sm" style="position: absolute; bottom: -20px; left: 20px; max-width: 85%; border-top: 3px solid var(--accent-color);">
                        <span class="text-accent tracking-wider text-uppercase small font-weight-bold d-block mb-1">${mainDate.toLocaleDateString('en-IN', {day:'numeric', month:'long', year:'numeric'})}</span>
                        <h4 class="font-serif mb-2">${main.title}</h4>
                        <p class="text-muted small mb-0"><i class="fas fa-map-marker-alt text-muted mr-1"></i> ${main.location}</p>
                    </div>
                </div>
            </div>
            <div class="col-lg-4 pl-lg-4 pt-4 pt-lg-0 d-flex flex-column justify-content-center">
    `;
    
    if (data.length > 1) {
        data.slice(1, 3).forEach(item => {
            const d = new Date(item.event_date);
            html += `
                <div class="mb-4">
                    <span class="text-muted tracking-wider text-uppercase small font-weight-bold d-block mb-1">${d.toLocaleDateString('en-IN', {month:'long', day:'numeric'})}</span>
                    <h5 class="font-serif mb-1">${item.title}</h5>
                    <p class="text-muted small mb-0">${item.location}</p>
                </div>
            `;
        });
    }
    
    html += `
            </div>
        </div>
    `;
    container.innerHTML = html;
}

function renderHomeJobs(data, container) {
    let html = '';
    data.slice(0, 4).forEach(item => {
        html += `
            <a href="jobs.html" class="job-row text-decoration-none text-dark hover-bg-light px-3 mx-n3">
                <div>
                    <h5 class="font-serif mb-1">${item.title}</h5>
                    <p class="text-muted small mb-0 d-md-none">${item.company}</p>
                </div>
                <div class="d-none d-md-block text-muted">${item.company || '-'}</div>
                <div class="text-muted"><i class="fas fa-map-marker-alt mr-1"></i> ${item.location}</div>
                <div class="text-right text-primary"><i class="fas fa-arrow-right"></i></div>
            </a>
        `;
    });
    container.innerHTML = html;
}

function renderHomeEmergency(data, container) {
    let html = '';
    data.slice(0, 4).forEach(item => {
        html += `
            <div class="col-lg-3 col-sm-6 mb-4 mb-lg-0">
                <div class="border-left border-secondary pl-4 text-left h-100 d-flex flex-column justify-content-center">
                    <span class="text-white-50 tracking-wider text-uppercase small d-block mb-2">${item.service}</span>
                    <h3 class="font-serif mb-3 text-white">${item.phone}</h3>
                    <a href="tel:${item.phone}" class="text-white text-decoration-none border-bottom border-white pb-1 d-inline-block" style="width: max-content;">Call Now</a>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
}

// ==========================================
// DEDICATED PAGE RENDERS
// ==========================================
// Basic table renders for full pages to avoid giant cards
function renderFullBusinesses(data, container) {
    let html = '<div class="row">';
    data.forEach(item => {
        html += `
        <div class="col-md-6 mb-4">
            <div class="bg-white p-4 border rounded">
                <span class="badge bg-light text-dark mb-2">${item.category}</span>
                <h4 class="font-serif">${item.name}</h4>
                <p class="text-muted small mb-3">${item.description}</p>
                <div class="d-flex justify-content-between align-items-center">
                    <span class="small"><i class="fas fa-phone-alt text-primary mr-1"></i> ${item.phone}</span>
                    <span class="small"><i class="fas fa-map-marker-alt text-danger mr-1"></i> ${item.address}</span>
                </div>
            </div>
        </div>`;
    });
    html += '</div>';
    container.innerHTML = html;
}

function renderFullServices(data, container) {
    let html = '<div class="list-group list-group-flush">';
    data.forEach(item => {
        html += `
        <div class="list-group-item bg-transparent py-4 border-bottom px-0">
            <div class="d-flex w-100 justify-content-between">
                <h5 class="mb-1 font-serif">${item.name}</h5>
                <small><a href="tel:${item.contact}" class="font-weight-bold text-primary">${item.contact}</a></small>
            </div>
            <p class="mb-1 text-muted">${item.description}</p>
        </div>`;
    });
    html += '</div>';
    container.innerHTML = html;
}

function renderFullEvents(data, container) {
    let html = '<div class="row">';
    data.forEach(item => {
        html += `
        <div class="col-md-12 mb-4">
            <div class="bg-white p-4 border rounded d-flex">
                <div class="mr-4 text-center border-right pr-4">
                    <h3 class="font-serif mb-0">${new Date(item.event_date).getDate()}</h3>
                    <small class="text-uppercase tracking-wider text-danger">${new Date(item.event_date).toLocaleDateString('en-IN', {month:'short'})}</small>
                </div>
                <div>
                    <h5 class="font-serif">${item.title}</h5>
                    <p class="mb-1 text-muted small">${item.description}</p>
                    <small class="font-weight-bold text-primary"><i class="fas fa-map-marker-alt mr-1"></i> ${item.location}</small>
                </div>
            </div>
        </div>`;
    });
    html += '</div>';
    container.innerHTML = html;
}

function renderFullNotices(data, container) {
    let html = '';
    data.forEach(item => {
        html += `
        <div class="bg-white p-4 border-left border-primary mb-3 shadow-sm">
            <small class="text-muted tracking-wider text-uppercase">${new Date(item.notice_date).toLocaleDateString('en-IN', {month:'long', day:'numeric', year:'numeric'})}</small>
            <h5 class="font-serif mt-2 mb-2">${item.title}</h5>
            <p class="mb-0 text-muted">${item.description}</p>
        </div>`;
    });
    container.innerHTML = html;
}

function renderFullJobs(data, container) {
    let html = '<div class="list-group list-group-flush">';
    data.forEach(item => {
        html += `
        <div class="list-group-item bg-white py-4 border px-4 mb-3 rounded shadow-sm">
            <div class="d-flex w-100 justify-content-between align-items-center mb-2">
                <h5 class="mb-1 font-serif">${item.title}</h5>
                <small class="text-muted">${new Date(item.posted_date).toLocaleDateString('en-IN')}</small>
            </div>
            <p class="mb-2 font-weight-bold text-dark">${item.company}</p>
            <p class="mb-3 text-muted">${item.description}</p>
            <div class="d-flex justify-content-between">
                <small class="text-primary"><i class="fas fa-map-marker-alt mr-1"></i> ${item.location}</small>
                <small><a href="tel:${item.contact}" class="btn btn-sm btn-outline-dark">Contact: ${item.contact}</a></small>
            </div>
        </div>`;
    });
    html += '</div>';
    container.innerHTML = html;
}

function renderFullEmergency(data, container) {
    let html = '<div class="row">';
    data.forEach(item => {
        html += `
        <div class="col-md-6 mb-4">
            <div class="bg-dark-green text-white p-5 text-center">
                <span class="text-white-50 text-uppercase tracking-wider small d-block mb-2">${item.service} - ${item.name}</span>
                <h2 class="font-serif text-white mb-3">${item.phone}</h2>
                <p class="text-white-50 small mb-4">${item.address}</p>
                <a href="tel:${item.phone}" class="btn btn-light px-4">Call Now</a>
            </div>
        </div>`;
    });
    html += '</div>';
    container.innerHTML = html;
}

function renderFullVillage(data, container) {
    const info = data[0];
    if(!info) return;
    
    container.innerHTML = `
        <div class="bg-white p-5 border rounded shadow-sm text-center">
            <h2 class="font-serif mb-4">Village Facts</h2>
            <div class="row">
                <div class="col-md-4 mb-4">
                    <h3 class="font-serif text-primary">${info.population.toLocaleString()}</h3>
                    <span class="small text-muted text-uppercase tracking-wider">Population</span>
                </div>
                <div class="col-md-4 mb-4">
                    <h3 class="font-serif text-primary">${info.district}</h3>
                    <span class="small text-muted text-uppercase tracking-wider">District</span>
                </div>
                <div class="col-md-4 mb-4">
                    <h3 class="font-serif text-primary">${info.state}</h3>
                    <span class="small text-muted text-uppercase tracking-wider">State</span>
                </div>
            </div>
        </div>
    `;
}
