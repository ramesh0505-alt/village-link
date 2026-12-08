
document.addEventListener('DOMContentLoaded', async () => {
    // Fetch data for homepage sections
    const [events, jobs, emergency] = await Promise.all([
        fetchAPI('/events'),
        fetchAPI('/jobs'),
        fetchAPI('/emergency-contacts')
    ]);
    
    // What's Happening (Events)
    renderList(events ? events.slice(0,3) : null, 'happening-container', item => `
        <div class="col-md-4 mb-4">
            <div class="bg-white border p-4 h-100 hover-lift">
                <span class="text-uppercase tracking-wider small text-accent fw-bold">${new Date(item.event_date).toLocaleDateString()}</span>
                <h4 class="font-serif mt-2 mb-3">${item.title}</h4>
                <p class="text-secondary small mb-4">${item.description.substring(0, 80)}...</p>
                <a href="event-details.html?id=${item.id}" class="text-primary fw-bold text-decoration-none">Read More <i class="fas fa-arrow-right ms-1"></i></a>
            </div>
        </div>
    `, "No upcoming events.", true);
    
    // Jobs
    renderList(jobs ? jobs.slice(0,4) : null, 'jobs-container', item => `
        <a href="job-details.html?id=${item.id}" class="d-block text-decoration-none text-dark border-bottom py-4 hover-bg-light px-3">
            <div class="row align-items-center">
                <div class="col-md-5"><h5 class="font-serif mb-1">${item.title}</h5></div>
                <div class="col-md-3 text-secondary small">${item.company}</div>
                <div class="col-md-3 text-secondary small"><i class="fas fa-map-marker-alt text-primary me-2"></i>${item.location}</div>
                <div class="col-md-1 text-end"><i class="fas fa-chevron-right text-primary"></i></div>
            </div>
        </a>
    `, "No job opportunities available.", true);
    
    // Emergency
    renderList(emergency ? emergency.slice(0,4) : null, 'emergency-container', item => `
        <div class="col-lg-3 col-md-6">
            <div class="bg-white p-4 border text-center h-100">
                <span class="text-uppercase tracking-wider small text-secondary d-block mb-2">${item.service}</span>
                <h3 class="font-serif text-danger mb-3">${item.phone}</h3>
                <a href="tel:${item.phone}" class="btn btn-outline-danger w-100 fw-bold">Call Now</a>
            </div>
        </div>
    `, "No emergency contacts listed.", true);
});
