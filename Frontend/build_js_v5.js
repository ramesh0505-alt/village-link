const fs = require('fs');
const path = require('path');

const jsDir = path.join(__dirname, 'js');
if (!fs.existsSync(jsDir)) fs.mkdirSync(jsDir);

// 1. api.js
const apiJs = `
const API_BASE = "http://localhost:3000/api";

async function fetchAPI(endpoint) {
    try {
        const response = await fetch(API_BASE + endpoint);
        if (!response.ok) throw new Error('API Error');
        return await response.json();
    } catch (err) {
        console.error('Fetch error:', err);
        return null; // Return null to signify error
    }
}
`;
fs.writeFileSync(path.join(jsDir, 'api.js'), apiJs);

// 2. main.js (utilities)
const mainJs = `
function renderList(data, containerId, renderFn, emptyMsg = "No information available right now.", hideOnEmpty = false) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    if (data === null) {
        if (hideOnEmpty && container.parentElement.tagName === 'SECTION') container.parentElement.style.display = 'none';
        else container.innerHTML = '<div class="alert alert-danger">Unable to load data. Please try again later.</div>';
        return;
    }
    
    if (data.length === 0) {
        if (hideOnEmpty && container.parentElement.tagName === 'SECTION') container.parentElement.style.display = 'none';
        else container.innerHTML = \`<div class="alert alert-light border py-4 text-center">\${emptyMsg}</div>\`;
        return;
    }
    
    // We have data
    if (hideOnEmpty && container.parentElement.tagName === 'SECTION') container.parentElement.style.display = 'block';
    container.innerHTML = data.map(renderFn).join('');
}
`;
fs.writeFileSync(path.join(jsDir, 'main.js'), mainJs);

// 3. home.js
const homeJs = `
document.addEventListener('DOMContentLoaded', async () => {
    // Fetch data for homepage sections
    const [events, jobs, emergency] = await Promise.all([
        fetchAPI('/events'),
        fetchAPI('/jobs'),
        fetchAPI('/emergency-contacts')
    ]);
    
    // What's Happening (Events)
    renderList(events ? events.slice(0,3) : null, 'happening-container', item => \`
        <div class="col-md-4 mb-4">
            <div class="bg-white border p-4 h-100 hover-lift">
                <span class="text-uppercase tracking-wider small text-accent fw-bold">\${new Date(item.event_date).toLocaleDateString()}</span>
                <h4 class="font-serif mt-2 mb-3">\${item.title}</h4>
                <p class="text-secondary small mb-4">\${item.description.substring(0, 80)}...</p>
                <a href="event-details.html?id=\${item.id}" class="text-primary fw-bold text-decoration-none">Read More <i class="fas fa-arrow-right ms-1"></i></a>
            </div>
        </div>
    \`, "No upcoming events.", true);
    
    // Jobs
    renderList(jobs ? jobs.slice(0,4) : null, 'jobs-container', item => \`
        <a href="job-details.html?id=\${item.id}" class="d-block text-decoration-none text-dark border-bottom py-4 hover-bg-light px-3">
            <div class="row align-items-center">
                <div class="col-md-5"><h5 class="font-serif mb-1">\${item.title}</h5></div>
                <div class="col-md-3 text-secondary small">\${item.company}</div>
                <div class="col-md-3 text-secondary small"><i class="fas fa-map-marker-alt text-primary me-2"></i>\${item.location}</div>
                <div class="col-md-1 text-end"><i class="fas fa-chevron-right text-primary"></i></div>
            </div>
        </a>
    \`, "No job opportunities available.", true);
    
    // Emergency
    renderList(emergency ? emergency.slice(0,4) : null, 'emergency-container', item => \`
        <div class="col-lg-3 col-md-6">
            <div class="bg-white p-4 border text-center h-100">
                <span class="text-uppercase tracking-wider small text-secondary d-block mb-2">\${item.service}</span>
                <h3 class="font-serif text-danger mb-3">\${item.phone}</h3>
                <a href="tel:\${item.phone}" class="btn btn-outline-danger w-100 fw-bold">Call Now</a>
            </div>
        </div>
    \`, "No emergency contacts listed.", true);
});
`;
fs.writeFileSync(path.join(jsDir, 'home.js'), homeJs);

// 4. Listing pages (generic factory)
const lists = [
    { name: 'businesses', endpoint: '/businesses', titleField: 'name', descField: 'category', icon: 'store' },
    { name: 'services', endpoint: '/services', titleField: 'name', descField: 'description', icon: 'hands-helping' },
    { name: 'places', endpoint: '/places', titleField: 'name', descField: 'category', icon: 'map-marker-alt' },
    { name: 'events', endpoint: '/events', titleField: 'title', descField: 'description', icon: 'calendar-alt' },
    { name: 'notices', endpoint: '/notices', titleField: 'title', descField: 'description', icon: 'bullhorn' },
    { name: 'jobs', endpoint: '/jobs', titleField: 'title', descField: 'company', icon: 'briefcase' },
    { name: 'facilities', endpoint: '/facilities', titleField: 'name', descField: 'category', icon: 'building' },
    { name: 'community', endpoint: '/community', titleField: 'title', descField: 'description', icon: 'users' }
];

lists.forEach(l => {
    const script = `
document.addEventListener('DOMContentLoaded', async () => {
    const data = await fetchAPI('${l.endpoint}');
    renderList(data, 'data-container', item => \`
        <div class="card mb-4 border-0 shadow-sm rounded-0">
            <div class="card-body p-4 d-flex align-items-center">
                <div class="bg-light p-4 text-primary me-4 d-none d-md-block">
                    <i class="fas fa-${l.icon} fs-3"></i>
                </div>
                <div class="flex-grow-1">
                    <h3 class="font-serif mb-2">\${item.${l.titleField}}</h3>
                    <p class="text-secondary mb-0">\${item.${l.descField}}</p>
                </div>
                <div class="ms-3">
                    <a href="\${'${l.name}'.replace(/s$/, '')}-details.html?id=\${item.id}" class="btn btn-outline-dark rounded-0 px-4">View</a>
                </div>
            </div>
        </div>
    \`, "No records available in this category.");
});
    `;
    fs.writeFileSync(path.join(jsDir, l.name + '.js'), script);
});

// 5. search.js
const searchJs = `
document.addEventListener('DOMContentLoaded', async () => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q');
    
    if (!q) {
        document.getElementById('search-title').innerText = "Please enter a search term.";
        document.getElementById('search-results').innerHTML = '';
        return;
    }
    
    document.getElementById('search-title').innerText = \`Search Results for "\${q}"\`;
    const data = await fetchAPI('/search?q=' + encodeURIComponent(q));
    
    renderList(data, 'search-results', item => \`
        <a href="#" class="list-group-item list-group-item-action py-4 border-bottom border-light">
            <div class="d-flex w-100 justify-content-between mb-2">
                <h5 class="mb-1 font-serif">\${item.title}</h5>
                <small class="badge bg-primary rounded-0">\${item.type}</small>
            </div>
            <p class="mb-1 text-secondary">\${item.description}</p>
        </a>
    \`, "No results found for your query. Try a different keyword.");
});
`;
fs.writeFileSync(path.join(jsDir, 'search.js'), searchJs);

// 6. emergency.js
const emergencyJs = `
document.addEventListener('DOMContentLoaded', async () => {
    const data = await fetchAPI('/emergency-contacts');
    renderList(data, 'emergency-container', item => \`
        <div class="col-md-6 col-lg-4">
            <div class="bg-white p-5 border text-center h-100 shadow-sm hover-lift">
                <div class="text-danger mb-3"><i class="fas fa-phone-alt fs-1"></i></div>
                <h4 class="font-serif mb-1">\${item.service}</h4>
                <p class="text-secondary mb-4">\${item.name || 'Emergency Support'}</p>
                <h2 class="font-serif text-dark mb-4">\${item.phone}</h2>
                <a href="tel:\${item.phone}" class="btn btn-danger btn-lg w-100 rounded-0 fw-bold tracking-wider text-uppercase py-3">Call Now</a>
            </div>
        </div>
    \`, "No emergency contacts available.");
});
`;
fs.writeFileSync(path.join(jsDir, 'emergency.js'), emergencyJs);

// 7. complaints.js
const complaintsJs = `
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('complaint-form');
    const msg = document.getElementById('complaint-msg');
    
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const subject = document.getElementById('subject').value;
            const description = document.getElementById('description').value;
            
            try {
                const response = await fetch(API_BASE + '/complaints', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ subject, description })
                });
                
                if (response.ok) {
                    msg.innerHTML = '<div class="alert alert-success rounded-0">Complaint submitted successfully.</div>';
                    form.reset();
                } else {
                    msg.innerHTML = '<div class="alert alert-danger rounded-0">Failed to submit complaint.</div>';
                }
            } catch (err) {
                msg.innerHTML = '<div class="alert alert-danger rounded-0">Network error. Please try again.</div>';
            }
        });
    }
});
`;
fs.writeFileSync(path.join(jsDir, 'complaints.js'), complaintsJs);

// 8. details.js (Shared mock for details pages since we don't have distinct endpoints for individual items right now, just filtering locally)
const detailsJs = `
document.addEventListener('DOMContentLoaded', async () => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const path = window.location.pathname;
    const container = document.getElementById('detail-container');
    
    if (!id) {
        container.innerHTML = '<div class="alert alert-warning">Invalid request. No ID provided.</div>';
        return;
    }
    
    // Determine endpoint based on page name
    let endpoint = '';
    let type = '';
    if (path.includes('business')) { endpoint = '/businesses'; type = 'Business'; }
    else if (path.includes('place')) { endpoint = '/places'; type = 'Place'; }
    else if (path.includes('event')) { endpoint = '/events'; type = 'Event'; }
    else if (path.includes('notice')) { endpoint = '/notices'; type = 'Notice'; }
    else if (path.includes('job')) { endpoint = '/jobs'; type = 'Job'; }
    
    if (endpoint) {
        const data = await fetchAPI(endpoint);
        if (data) {
            const item = data.find(d => d.id == id);
            if (item) {
                const title = item.title || item.name || 'Details';
                const desc = item.description || item.category || 'No description provided.';
                
                container.innerHTML = \`
                    <div class="row">
                        <div class="col-lg-8">
                            <span class="badge bg-primary rounded-0 mb-3">\${type}</span>
                            <h1 class="font-serif display-4 fw-bold mb-4">\${title}</h1>
                            <p class="lead text-secondary mb-5">\${desc}</p>
                            
                            <hr class="mb-5">
                            <h4 class="font-serif mb-3">Information</h4>
                            <ul class="list-unstyled">
                                \${item.location || item.address ? \`<li class="mb-3"><i class="fas fa-map-marker-alt text-primary me-3"></i>\${item.location || item.address}</li>\` : ''}
                                \${item.phone || item.contact ? \`<li class="mb-3"><i class="fas fa-phone-alt text-primary me-3"></i>\${item.phone || item.contact}</li>\` : ''}
                                \${item.company ? \`<li class="mb-3"><i class="fas fa-building text-primary me-3"></i>\${item.company}</li>\` : ''}
                            </ul>
                        </div>
                    </div>
                \`;
            } else {
                container.innerHTML = '<div class="alert alert-warning">Record not found.</div>';
            }
        } else {
            container.innerHTML = '<div class="alert alert-danger">Error loading data.</div>';
        }
    }
});
`;
fs.writeFileSync(path.join(jsDir, 'details.js'), detailsJs);

// 9. info.js (For static info pages to load basic dynamic data)
const infoJs = `
document.addEventListener('DOMContentLoaded', async () => {
    const content = document.getElementById('info-content');
    if(!content) return;
    
    const data = await fetchAPI('/village');
    if (data && data[0]) {
        content.innerHTML = \`
            <h2 class="font-serif mb-4">Community Information</h2>
            <p class="lead text-secondary mb-5">Our village is located in the beautiful district of \${data[0].district}, \${data[0].state}. We are a growing community with a population of over \${data[0].population.toLocaleString()}.</p>
            <p>This section is dedicated to providing you with the most up-to-date information regarding our local governance, educational institutions, health facilities, transport options, and agricultural economy.</p>
            <p>Please check back regularly for official updates and announcements from the Panchayat.</p>
        \`;
    } else {
        content.innerHTML = '<div class="alert alert-warning">Information currently unavailable.</div>';
    }
});
`;
fs.writeFileSync(path.join(jsDir, 'info.js'), infoJs);

console.log("Generated all JavaScript modules for V5.");
