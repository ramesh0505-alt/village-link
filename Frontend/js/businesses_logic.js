
document.addEventListener('DOMContentLoaded', async () => {
    const dataContainer = document.getElementById('data-container');
    const featuredContainer = document.getElementById('featured-container');
    if(!dataContainer) return;
    
    try {
        const data = await fetchAPI('/businesses');
        if (!data || data.length === 0) {
            dataContainer.innerHTML = '<div class="alert alert-light border p-5 text-center w-100"><p class="fs-5 text-secondary mb-0">No businesses have been added yet.</p></div>';
            return;
        }
        
        // Render Featured (just pick first 3 for demo)
        const featured = data.slice(0, 3);
        if(featuredContainer && featured.length > 0) {
            featuredContainer.innerHTML = featured.map(f => `
                <div class="col-md-4">
                    <div class="card h-100 border-0 shadow-sm">
                        <div class="card-body p-4">
                            <span class="badge bg-warning text-dark mb-2">Featured</span>
                            <h5 class="fw-bold mb-2">${f.name}</h5>
                            <p class="text-secondary small mb-3">${f.description ? f.description.substring(0,60)+'...' : ''}</p>
                            <a href="business-details.html?id=${f.id}" class="btn btn-sm btn-outline-dark w-100">VIEW DETAILS</a>
                        </div>
                    </div>
                </div>
            `).join('');
        }
        
        // Render Directory
        dataContainer.innerHTML = data.map(f => `
            <div class="col-md-6">
                <div class="card border-0 shadow-sm h-100 d-flex flex-row align-items-center p-3 hover-lift">
                    <div class="bg-light p-3 text-primary rounded me-3">
                        <i class="fas fa-store fs-4"></i>
                    </div>
                    <div class="flex-grow-1">
                        <h6 class="fw-bold mb-1">${f.name}</h6>
                        <p class="small text-muted mb-1">${f.category || 'General'}</p>
                        ${f.contact ? `<p class="small fw-bold text-secondary mb-0"><i class="fas fa-phone-alt me-1"></i>${f.contact}</p>` : ''}
                    </div>
                    <a href="business-details.html?id=${f.id}" class="btn btn-sm btn-primary">VIEW</a>
                </div>
            </div>
        `).join('');
        
    } catch (e) {
        dataContainer.innerHTML = '<div class="alert alert-danger p-4 w-100">Error loading data. Please try again later.</div>';
    }
});
