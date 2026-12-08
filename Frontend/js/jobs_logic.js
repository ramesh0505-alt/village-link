
document.addEventListener('DOMContentLoaded', async () => {
    const dataContainer = document.getElementById('data-container');
    if(!dataContainer) return;
    
    try {
        const data = await fetchAPI('/jobs');
        if (!data || data.length === 0) {
            dataContainer.innerHTML = '<div class="alert alert-light border p-5 text-center w-100"><p class="fs-5 text-secondary mb-0">No jobs posted right now.</p></div>';
            return;
        }
        
        dataContainer.innerHTML = data.map(f => `
            <div class="col-12">
                <div class="card border-0 shadow-sm mb-2 hover-lift">
                    <div class="card-body p-4 d-md-flex align-items-center justify-content-between">
                        <div class="d-flex align-items-center mb-3 mb-md-0">
                            <div class="bg-primary bg-opacity-10 text-primary p-3 rounded me-4">
                                <i class="fas fa-briefcase fs-3"></i>
                            </div>
                            <div>
                                <h4 class="font-serif fw-bold mb-1">${f.title}</h4>
                                <p class="text-secondary small mb-0">${f.company_name || 'Local Business'} &bull; ${f.location || 'Vanukuru'}</p>
                            </div>
                        </div>
                        <div class="text-md-end">
                            ${f.salary ? `<div class="fw-bold text-success mb-2">${f.salary}</div>` : ''}
                            <a href="job-details.html?id=${f.id}" class="btn btn-outline-primary px-4">Apply Now</a>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    } catch (e) {
        dataContainer.innerHTML = '<div class="alert alert-danger p-4 w-100">Error loading data. Please try again later.</div>';
    }
});
