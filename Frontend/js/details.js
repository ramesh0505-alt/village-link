document.addEventListener('DOMContentLoaded', async () => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const path = window.location.pathname;
    const container = document.getElementById('detail-container');
    
    // Determine endpoint based on page name
    let endpoint = '';
    let type = '';
    let emptyPhrase = 'an item';
    
    if (path.includes('business')) { endpoint = '/businesses'; type = 'Business'; emptyPhrase = 'a business'; }
    else if (path.includes('place')) { endpoint = '/places'; type = 'Place'; emptyPhrase = 'a place'; }
    else if (path.includes('event')) { endpoint = '/events'; type = 'Event'; emptyPhrase = 'an event'; }
    else if (path.includes('notice')) { endpoint = '/notices'; type = 'Notice'; emptyPhrase = 'a notice'; }
    else if (path.includes('job')) { endpoint = '/jobs'; type = 'Job'; emptyPhrase = 'a job'; }
    else if (path.includes('facility')) { endpoint = '/facilities'; type = 'Facility'; emptyPhrase = 'a facility'; }
    else if (path.includes('service')) { endpoint = '/services'; type = 'Service'; emptyPhrase = 'a service'; }
    else if (path.includes('community')) { endpoint = '/community'; type = 'Community Update'; emptyPhrase = 'an update'; }

    if (!id || id === 'undefined' || id === 'null') {
        container.innerHTML = `
            <div class="alert alert-light border p-5 text-center mt-4">
                <p class="mb-0 text-secondary fs-5">Select ${emptyPhrase} to view its details.</p>
                <a href="javascript:history.back()" class="btn btn-outline-dark mt-4 px-4">Go Back</a>
            </div>
        `;
        return;
    }
    
    if (endpoint) {
        const data = await fetchAPI(endpoint);
        if (data) {
            const item = data.find(d => d.id == id);
            if (item) {
                const title = item.title || item.name || item.subject || 'Details';
                const desc = item.description || 'No description provided.';
                
                let dateStr = '';
                const rawDate = item.notice_date || item.event_date || item.posted_date || item.created_at || item.update_date;
                if (rawDate) {
                    dateStr = new Date(rawDate).toLocaleDateString('en-IN', {month:'long', day:'numeric', year:'numeric'});
                }

                container.innerHTML = `
                    <div class="row">
                        <div class="col-lg-8">
                            <span class="badge bg-primary rounded-0 mb-3">${type}</span>
                            ${item.category ? `<span class="badge bg-secondary rounded-0 mb-3 ms-2">${item.category}</span>` : ''}
                            ${item.status ? `<span class="badge ${item.status === 'Resolved' ? 'bg-success' : 'bg-warning'} rounded-0 mb-3 ms-2">${item.status}</span>` : ''}
                            
                            <h1 class="font-serif display-4 fw-bold mb-4">${title}</h1>
                            
                            ${dateStr ? `<p class="text-muted mb-4"><i class="far fa-calendar-alt me-2"></i>${dateStr}</p>` : ''}
                            
                            <div class="card border-0 shadow-sm mb-5">
                                <div class="card-body p-4 p-md-5">
                                    <p class="lead text-secondary mb-0" style="line-height: 1.8;">${desc}</p>
                                </div>
                            </div>
                            
                            <h4 class="font-serif mb-3 border-bottom pb-2">Additional Information</h4>
                            <ul class="list-unstyled mt-4">
                                ${item.location || item.address ? `<li class="mb-3 d-flex align-items-start"><i class="fas fa-map-marker-alt text-primary mt-1 me-3"></i><div><strong>Location:</strong><br><span class="text-secondary">${item.location || item.address}</span></div></li>` : ''}
                                ${item.phone || item.contact ? `<li class="mb-3 d-flex align-items-start"><i class="fas fa-phone-alt text-primary mt-1 me-3"></i><div><strong>Contact:</strong><br><span class="text-secondary">${item.phone || item.contact}</span></div></li>` : ''}
                                ${item.company ? `<li class="mb-3 d-flex align-items-start"><i class="fas fa-building text-primary mt-1 me-3"></i><div><strong>Company:</strong><br><span class="text-secondary">${item.company}</span></div></li>` : ''}
                                ${item.service ? `<li class="mb-3 d-flex align-items-start"><i class="fas fa-tools text-primary mt-1 me-3"></i><div><strong>Service:</strong><br><span class="text-secondary">${item.service}</span></div></li>` : ''}
                            </ul>
                        </div>
                    </div>
                `;
            } else {
                container.innerHTML = '<div class="alert alert-warning p-4 rounded-0">Record not found.</div>';
            }
        } else {
            container.innerHTML = '<div class="alert alert-danger p-4 rounded-0">Error loading data. Please try again later.</div>';
        }
    } else {
        container.innerHTML = '<div class="alert alert-danger p-4 rounded-0">Invalid Page Request.</div>';
    }
});
