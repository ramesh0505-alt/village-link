
document.addEventListener('DOMContentLoaded', async () => {
    const dataContainer = document.getElementById('data-container');
    if(!dataContainer) return;
    
    try {
        const data = await fetchAPI('/places');
        if (!data || data.length === 0) {
            dataContainer.innerHTML = '<div class="alert alert-light border p-5 text-center w-100"><p class="fs-5 text-secondary mb-0">No places have been added yet.</p></div>';
            return;
        }
        
        const featuredContainer = document.getElementById('featured-place-container');
        if (featuredContainer && data.length > 0) {
            const f = data[0];
            const imgPath = f.image ? f.image : (f.image_url ? f.image_url : 'images/places2.jpg');
            featuredContainer.innerHTML = `
              <div class="card border-0 shadow-sm bg-light overflow-hidden">
                <div class="row g-0">
                    <div class="col-md-5">
                        <img src="${imgPath}" class="img-fluid h-100 object-fit-cover" alt="Featured place">
                    </div>
                    <div class="col-md-7 p-4 p-lg-5 d-flex flex-column justify-content-center">
                        <span class="text-primary fw-bold small text-uppercase tracking-wider mb-2">${f.category || f.type || 'Community Space'}</span>
                        <h2 class="font-serif fw-bold mb-3">${f.name}</h2>
                        <p class="lead text-secondary mb-4">${f.description ? f.description : 'Explore this prominent place in Vanukuru.'}</p>
                        ${f.location ? `<p class="fw-bold mb-4"><i class="fas fa-location-dot text-primary me-2"></i>${f.location}</p>` : ''}
                        <div><a href="place-details.html?id=${f.id}" class="btn btn-outline-primary px-4">VIEW DETAILS</a></div>
                    </div>
                </div>
              </div>
            `;
        }

        const rest = data.length > 1 ? data.slice(1) : data;

        dataContainer.innerHTML = rest.map(f => `
            <div class="col-md-6 col-lg-4">
                <div class="card h-100 border-0 shadow-sm hover-lift">
                    <div class="card-body p-4">
                        <div class="d-flex justify-content-between align-items-start mb-3">
                            <span class="badge bg-success bg-opacity-10 text-success px-2 py-1">${f.category || f.type || 'Place'}</span>
                            <i class="fas fa-map-marker-alt text-muted opacity-50"></i>
                        </div>
                        <h4 class="font-serif fw-bold mb-2">${f.name}</h4>
                        <p class="text-secondary small mb-3">${f.description ? f.description.substring(0,80)+'...' : 'No description available'}</p>
                        ${f.location ? `<p class="small fw-bold text-dark mb-4"><i class="fas fa-location-dot text-primary me-2"></i>${f.location}</p>` : ''}
                        <a href="place-details.html?id=${f.id}" class="btn btn-sm btn-outline-dark w-100">VIEW DETAILS</a>
                    </div>
                </div>
            </div>
        `).join('');
    } catch (e) {
        dataContainer.innerHTML = '<div class="alert alert-danger p-4 w-100">Error loading data. Please try again later.</div>';
    }
});
