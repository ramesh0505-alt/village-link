
document.addEventListener('DOMContentLoaded', async () => {
    // Businesses
    const busContainer = document.getElementById('agri-businesses-container');
    const equipContainer = document.getElementById('agri-equipment-container');
    
    if(busContainer) {
        try {
            const data = await fetchAPI('/businesses');
            if(data) {
                const agData = data.filter(d => d.category && d.category.toLowerCase().includes('agri'));
                if (agData.length === 0) {
                    busContainer.innerHTML = '<div class="col-12"><div class="alert alert-light border p-4 text-center"><p class="text-secondary mb-0">No agricultural businesses have been added yet.</p></div></div>';
                } else {
                    busContainer.innerHTML = agData.map(f => `
                        <div class="col-md-6">
                            <div class="card h-100 border-0 shadow-sm">
                                <div class="card-body p-4">
                                    <h5 class="fw-bold mb-2">${f.name}</h5>
                                    <p class="text-muted small mb-0">${f.description || ''}</p>
                                    <a href="business-details.html?id=${f.id}" class="btn btn-sm btn-outline-success mt-3">View</a>
                                </div>
                            </div>
                        </div>
                    `).join('');
                }
                
                // Also check for tractor/equipment in businesses
                const eqData = data.filter(d => d.category && (d.category.toLowerCase().includes('tractor') || d.category.toLowerCase().includes('hardware')));
                if(eqData.length === 0) {
                    equipContainer.innerHTML = '<div class="col-12"><div class="alert alert-light border p-4 text-center"><p class="text-secondary mb-0">No equipment services have been added yet.</p></div></div>';
                } else {
                     equipContainer.innerHTML = eqData.map(f => `
                        <div class="col-md-6">
                            <div class="card h-100 border-0 shadow-sm bg-light">
                                <div class="card-body p-4">
                                    <h5 class="fw-bold mb-2">${f.name}</h5>
                                    ${f.contact ? `<p class="small text-secondary mb-0"><i class="fas fa-phone-alt me-2"></i>${f.contact}</p>` : ''}
                                </div>
                            </div>
                        </div>
                    `).join('');
                }
            }
        } catch(e) {}
    }

    // Services
    const servContainer = document.getElementById('agri-services-container');
    if(servContainer) {
        try {
            const data = await fetchAPI('/services');
            if(data) {
                const sData = data.filter(d => d.category && (d.category.toLowerCase().includes('agri') || d.category.toLowerCase().includes('tractor')));
                if (sData.length === 0) {
                    servContainer.innerHTML = '<div class="alert alert-light border p-4 text-center"><p class="text-secondary small mb-0">No agricultural services have been added yet.</p></div>';
                } else {
                    servContainer.innerHTML = sData.map(f => `
                        <div class="card border-0 border-bottom mb-3 pb-3 rounded-0 bg-transparent">
                            <div class="card-body p-0">
                                <h6 class="fw-bold mb-1">${f.name}</h6>
                                ${f.provider ? `<p class="small text-muted mb-1">${f.provider}</p>` : ''}
                                ${f.contact ? `<p class="small text-success fw-bold mb-0">${f.contact}</p>` : ''}
                            </div>
                        </div>
                    `).join('');
                }
            }
        } catch(e) {}
    }
});
