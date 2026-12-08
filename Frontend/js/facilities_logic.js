
document.addEventListener('DOMContentLoaded', async () => {
    const container = document.getElementById('facilities-container');
    if(!container) return;
    
    try {
        const data = await fetchAPI('/facilities');
        if (!data || data.length === 0) {
            container.innerHTML = '<div class="alert alert-light border p-5 text-center"><p class="fs-5 text-secondary mb-2">No facilities have been added yet.</p><p class="text-muted small mb-0">Facility information will appear here as the directory grows.</p></div>';
            return;
        }
        
        container.innerHTML = data.map(f => `
            <div class="col-md-6 col-lg-4">
                <div class="card h-100 border-0 shadow-sm hover-lift">
                    <div class="card-body p-4">
                        <span class="badge bg-secondary mb-2">${f.category || 'Facility'}</span>
                        <h4 class="font-serif fw-bold mb-2">${f.name}</h4>
                        <p class="text-muted small mb-3">${f.description ? f.description.substring(0, 100) + '...' : 'No description available'}</p>
                        ${f.location ? `<p class="small mb-1"><i class="fas fa-map-marker-alt text-primary me-2"></i>${f.location}</p>` : ''}
                        ${f.contact ? `<p class="small mb-3"><i class="fas fa-phone-alt text-primary me-2"></i>${f.contact}</p>` : ''}
                        <a href="facility-details.html?id=${f.id}" class="btn btn-sm btn-outline-dark mt-2">View Facility</a>
                    </div>
                </div>
            </div>
        `).join('');
    } catch (e) {
        container.innerHTML = '<div class="alert alert-danger p-4">Error loading data. Please try again later.</div>';
    }
});
