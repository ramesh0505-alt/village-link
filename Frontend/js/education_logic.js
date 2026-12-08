
document.addEventListener('DOMContentLoaded', async () => {
    const container = document.getElementById('education-container');
    if(!container) return;
    
    try {
        const data = await fetchAPI('/education');
        if (!data || data.length === 0) {
            container.innerHTML = '<div class="alert alert-light border p-5 text-center"><p class="fs-5 text-secondary mb-0">No education records have been added yet.</p></div>';
            return;
        }
        
        container.innerHTML = data.map(f => `
            <div class="col-md-6 col-lg-4">
                <div class="card h-100 border-0 shadow-sm hover-lift">
                    <div class="card-body p-4">
                        <span class="badge bg-info text-dark mb-2">${f.type || f.category || 'Education'}</span>
                        <h4 class="font-serif fw-bold mb-2">${f.name || f.institution_name}</h4>
                        ${f.location || f.address ? `<p class="small mb-2"><i class="fas fa-map-marker-alt text-primary me-2"></i>${f.location || f.address}</p>` : ''}
                        <p class="text-muted small mb-3">${f.description ? f.description : 'No description available'}</p>
                        ${f.contact || f.phone ? `<p class="small fw-bold mb-0"><i class="fas fa-phone-alt text-primary me-2"></i>${f.contact || f.phone}</p>` : ''}
                    </div>
                </div>
            </div>
        `).join('');
    } catch (e) {
        container.innerHTML = '<div class="alert alert-danger p-4">Error loading data. Please try again later.</div>';
    }
});
