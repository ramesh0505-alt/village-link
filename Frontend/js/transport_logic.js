
document.addEventListener('DOMContentLoaded', async () => {
    // 1. Places/Facilities
    const placContainer = document.getElementById('transport-places-container');
    if(placContainer) {
        try {
            const data = await fetchAPI('/places');
            if(data) {
                const tData = data.filter(d => d.category && (d.category.toLowerCase().includes('transport') || d.category.toLowerCase().includes('bus')));
                if (tData.length === 0) {
                    placContainer.innerHTML = '<div class="col-12"><div class="alert alert-light border p-4 text-center"><p class="text-secondary mb-0">No transport facilities have been added yet.</p></div></div>';
                } else {
                    placContainer.innerHTML = tData.map(f => `
                        <div class="col-md-6">
                            <div class="card h-100 border-0 shadow-sm bg-light">
                                <div class="card-body p-4">
                                    <h5 class="fw-bold mb-2"><i class="fas fa-bus text-primary me-2"></i>${f.name}</h5>
                                    ${f.location ? `<p class="small text-secondary mb-0">${f.location}</p>` : ''}
                                </div>
                            </div>
                        </div>
                    `).join('');
                }
            }
        } catch(e) {}
    }

    // 2. Services
    const servContainer = document.getElementById('transport-services-container');
    if(servContainer) {
        try {
            const data = await fetchAPI('/services');
            if(data) {
                const tData = data.filter(d => d.category && (d.category.toLowerCase().includes('transport') || d.category.toLowerCase().includes('travel') || d.category.toLowerCase().includes('auto')));
                if (tData.length === 0) {
                    servContainer.innerHTML = '<div class="alert alert-light border p-4 text-center"><p class="text-secondary small mb-0">No transport services have been added yet.</p></div>';
                } else {
                    servContainer.innerHTML = tData.map(f => `
                        <div class="card border-0 border-bottom mb-3 pb-3 rounded-0 bg-transparent">
                            <div class="card-body p-0">
                                <h6 class="fw-bold mb-1">${f.name}</h6>
                                ${f.contact ? `<p class="small text-primary fw-bold mb-0">${f.contact}</p>` : ''}
                            </div>
                        </div>
                    `).join('');
                }
            }
        } catch(e) {}
    }
});
