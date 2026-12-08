
document.addEventListener('DOMContentLoaded', async () => {
    const dataContainer = document.getElementById('data-container');
    if(!dataContainer) return;
    
    try {
        const data = await fetchAPI('/services');
        if (!data || data.length === 0) {
            dataContainer.innerHTML = '<div class="alert alert-light border p-5 text-center w-100"><p class="fs-5 text-secondary mb-0">No services have been added yet.</p></div>';
            return;
        }
        
        dataContainer.innerHTML = data.map(f => `
            <div class="col-md-6 col-lg-4">
                <div class="card h-100 border-0 shadow-sm border-top border-3 border-primary">
                    <div class="card-body p-4">
                        <h4 class="font-serif fw-bold mb-2">${f.name}</h4>
                        <p class="text-secondary small mb-3">${f.description ? f.description.substring(0,80)+'...' : 'Service description not provided.'}</p>
                        <div class="bg-light p-3 rounded mb-3">
                            ${f.contact ? `<p class="small fw-bold text-dark mb-1"><i class="fas fa-phone-alt text-primary me-2"></i>${f.contact}</p>` : ''}
                            ${f.address ? `<p class="small text-muted mb-0"><i class="fas fa-map-marker-alt text-primary me-2"></i>${f.address}</p>` : ''}
                        </div>
                        <a href="service-details.html?id=${f.id}" class="btn btn-sm btn-primary w-100">View Service</a>
                    </div>
                </div>
            </div>
        `).join('');
    } catch (e) {
        dataContainer.innerHTML = '<div class="alert alert-danger p-4 w-100">Error loading data. Please try again later.</div>';
    }
});
