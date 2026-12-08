
document.addEventListener('DOMContentLoaded', async () => {
    const upcomingContainer = document.getElementById('upcoming-container');
    const pastContainer = document.getElementById('past-container');
    const featuredContainer = document.getElementById('featured-event-container');
    
    if(!upcomingContainer) return;
    
    try {
        const data = await fetchAPI('/events');
        if (!data || data.length === 0) {
            upcomingContainer.innerHTML = '<div class="alert alert-light border p-5 text-center w-100"><p class="fs-5 text-secondary mb-0">No events have been posted yet.</p></div>';
            pastContainer.innerHTML = '<p class="text-muted small">No events found.</p>';
            return;
        }
        
        const now = new Date();
        const upcomingData = [];
        const pastData = [];

        data.forEach(item => {
            const eventDate = new Date(item.event_date || item.created_at);
            if (eventDate >= now || isNaN(eventDate.getTime())) {
                upcomingData.push(item);
            } else {
                pastData.push(item);
            }
        });

        // Sort upcoming ascending (closest first)
        upcomingData.sort((a, b) => new Date(a.event_date || a.created_at) - new Date(b.event_date || b.created_at));
        // Sort past descending (newest past event first)
        pastData.sort((a, b) => new Date(b.event_date || b.created_at) - new Date(a.event_date || a.created_at));

        const featured = upcomingData.length > 0 ? upcomingData.shift() : pastData.length > 0 ? pastData.shift() : null;

        if(featuredContainer && featured) {
            let dateStr = featured.event_date ? new Date(featured.event_date).toLocaleDateString('en-IN', {month:'short', day:'numeric', year:'numeric'}) : '';
            let demoLabel = featured.title.toLowerCase().includes('sample') || featured.title.toLowerCase().includes('demo') ? `<span class="badge bg-secondary ms-2">Sample Event</span>` : '';
            featuredContainer.innerHTML = `
              <h3 class="font-serif fw-bold border-bottom pb-2 mb-4 text-primary">Featured Event</h3>
              <div class="card border-0 shadow bg-dark text-white overflow-hidden">
                <div class="row g-0">
                    <div class="col-md-7 p-4 p-lg-5 d-flex flex-column justify-content-center">
                        ${dateStr ? `<span class="text-warning fw-bold small text-uppercase tracking-wider mb-3"><i class="far fa-calendar-alt me-2"></i>${dateStr}${demoLabel}</span>` : ''}
                        <h2 class="font-serif fw-bold mb-3">${featured.title}</h2>
                        <p class="lead text-white-50 mb-4">${featured.description ? featured.description.substring(0, 150) + '...' : ''}</p>
                        ${featured.location ? `<p class="fw-bold mb-4"><i class="fas fa-map-marker-alt text-danger me-2"></i>${featured.location}</p>` : ''}
                        <div><a href="event-details.html?id=${featured.id}" class="btn btn-primary px-4">VIEW EVENT</a></div>
                    </div>
                </div>
              </div>
            `;
        }

        const upcoming = upcomingData;
        const past = pastData;

        if(upcoming.length === 0) {
             upcomingContainer.innerHTML = '<div class="alert alert-light border p-4 text-center w-100"><p class="text-secondary mb-0">No other upcoming events.</p></div>';
        } else {
             upcomingContainer.innerHTML = upcoming.map(f => {
                let dateStr = f.event_date ? new Date(f.event_date).toLocaleDateString('en-IN', {month:'short', day:'numeric'}) : '';
                let demoLabel = f.title.toLowerCase().includes('sample') || f.title.toLowerCase().includes('demo') ? `<span class="badge bg-secondary ms-2">Sample Event</span>` : '';
                return `
                <div class="col-md-6">
                    <div class="card h-100 border-0 shadow-sm hover-lift">
                        <div class="card-body p-4">
                            ${dateStr ? `<span class="badge bg-danger mb-3">${dateStr}</span>` : ''} ${demoLabel}
                            <h5 class="font-serif fw-bold mb-2">${f.title}</h5>
                            ${f.location ? `<p class="small text-primary fw-bold mb-2"><i class="fas fa-location-dot me-1"></i>${f.location}</p>` : ''}
                            <p class="text-secondary small mb-3">${f.description ? f.description.substring(0,60)+'...' : ''}</p>
                            <a href="event-details.html?id=${f.id}" class="btn btn-sm btn-outline-dark">VIEW EVENT</a>
                        </div>
                    </div>
                </div>
             `}).join('');
        }
        
        if(pastContainer) {
            if(past.length === 0) pastContainer.innerHTML = '<p class="text-muted small">No past events found.</p>';
            else {
                pastContainer.innerHTML = past.map(f => `
                    <div class="card border-0 bg-transparent border-bottom mb-3 pb-3 rounded-0">
                        <div class="card-body p-0">
                            <h6 class="fw-bold mb-1">${f.title}</h6>
                            <a href="event-details.html?id=${f.id}" class="small text-decoration-none fw-bold">View details &rarr;</a>
                        </div>
                    </div>
                `).join('');
            }
        }

    } catch (e) {
        upcomingContainer.innerHTML = '<div class="alert alert-danger p-4 w-100">Error loading data. Please try again later.</div>';
    }
});
