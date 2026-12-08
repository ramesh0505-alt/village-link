
document.addEventListener('DOMContentLoaded', async () => {
    // 1. Facilities
    const facContainer = document.getElementById('health-facilities-container');
    if(facContainer) {
        try {
            const data = await fetchAPI('/facilities');
            if(data) {
                const healthData = data.filter(d => d.category && d.category.toLowerCase().includes('health'));
                if (healthData.length === 0) {
                    facContainer.innerHTML = '<div class="col-12"><div class="alert alert-light border p-4 text-center"><p class="text-secondary mb-0">No healthcare records have been added yet.</p></div></div>';
                } else {
                    facContainer.innerHTML = healthData.map(f => `
                        <div class="col-md-6">
                            <div class="card h-100 border-0 shadow-sm">
                                <div class="card-body p-4">
                                    <h5 class="fw-bold mb-2">${f.name}</h5>
                                    <p class="text-muted small mb-3">${f.description || 'No description available'}</p>
                                    ${f.location ? `<p class="small mb-1"><i class="fas fa-map-marker-alt text-primary me-2"></i>${f.location}</p>` : ''}
                                    ${f.contact ? `<p class="small mb-0"><i class="fas fa-phone-alt text-primary me-2"></i>${f.contact}</p>` : ''}
                                </div>
                            </div>
                        </div>
                    `).join('');
                }
            }
        } catch(e) {}
    }

    // 2. Services
    const servContainer = document.getElementById('health-services-container');
    if(servContainer) {
        try {
            const data = await fetchAPI('/services');
            if(data) {
                const healthData = data.filter(d => d.category && (d.category.toLowerCase().includes('health') || d.category.toLowerCase().includes('medical')));
                if (healthData.length === 0) {
                    servContainer.innerHTML = '<div class="col-12"><div class="alert alert-light border p-4 text-center"><p class="text-secondary mb-0">No healthcare records have been added yet.</p></div></div>';
                } else {
                    servContainer.innerHTML = healthData.map(f => `
                        <div class="col-md-6">
                            <div class="card h-100 border-0 shadow-sm">
                                <div class="card-body p-4">
                                    <h5 class="fw-bold mb-2">${f.name}</h5>
                                    ${f.provider ? `<p class="text-primary small fw-bold mb-2">${f.provider}</p>` : ''}
                                    <p class="text-muted small mb-0">${f.description || 'No description available'}</p>
                                </div>
                            </div>
                        </div>
                    `).join('');
                }
            }
        } catch(e) {}
    }
    
    // 3. Emergency Contacts
    const emContainer = document.getElementById('health-emergency-container');
    if(emContainer) {
        try {
            const data = await fetchAPI('/emergency-contacts');
            if(data && data.length > 0) {
                const healthData = data.filter(d => d.type && d.type.toLowerCase().includes('health') || d.type.toLowerCase().includes('hospital') || d.type.toLowerCase().includes('ambulance'));
                
                const list = healthData.length > 0 ? healthData : data.slice(0,3);
                
                emContainer.innerHTML = list.map(f => `
                    <div class="card border-0 bg-light mb-3">
                        <div class="card-body p-3">
                            <h6 class="fw-bold mb-1">${f.name}</h6>
                            <p class="small text-muted mb-2">${f.type}</p>
                            <a href="tel:${f.phone}" class="btn btn-sm btn-outline-primary fw-bold w-100">CALL NOW</a>
                        </div>
                    </div>
                `).join('');
            } else {
                emContainer.innerHTML = '<p class="text-muted small">No emergency contacts listed.</p>';
            }
        } catch(e) {}
    }
});
