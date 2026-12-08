
document.addEventListener('DOMContentLoaded', async () => {
    const latestContainer = document.getElementById('latest-container');
    const olderContainer = document.getElementById('older-container');
    
    if(!latestContainer) return;
    
    try {
        const data = await fetchAPI('/notices');
        if (!data || data.length === 0) {
            latestContainer.innerHTML = '<div class="alert alert-light border p-5 text-center w-100"><p class="fs-5 text-secondary mb-0">No notices available.</p></div>';
            olderContainer.innerHTML = '<p class="text-muted small">No older notices.</p>';
            return;
        }
        
        data.sort((a,b) => new Date(b.created_at) - new Date(a.created_at));
        
        const latest = data.slice(0, 1);
        const recent = data.slice(1, 5);
        const older = data.slice(5);

        latestContainer.innerHTML = latest.map(f => {
            let dateStr = f.created_at ? new Date(f.created_at).toLocaleDateString('en-IN', {month:'long', day:'numeric', year:'numeric'}) : '';
            let demoLabel = f.title.toLowerCase().includes('sample') || f.title.toLowerCase().includes('demo') ? `<span class="badge bg-secondary ms-2">Sample / Demo Notice</span>` : '';
            return `
            <div class="card border-0 shadow-sm mb-4 bg-danger text-white">
                <div class="card-body p-4 p-lg-5">
                    <div class="d-flex justify-content-between align-items-center mb-3">
                        <span class="badge bg-white text-danger">FEATURED NOTICE</span>
                        <span class="small fw-bold text-white-50">${dateStr}</span>
                    </div>
                    <h2 class="font-serif fw-bold mb-3">${f.title} ${demoLabel}</h2>
                    ${f.issued_by ? `<p class="small fw-bold mb-3">Issued by: ${f.issued_by}</p>` : ''}
                    <p class="lead mb-4 opacity-75">${f.content ? f.content.substring(0, 200) + '...' : ''}</p>
                    <a href="notice-details.html?id=${f.id}" class="btn btn-light fw-bold px-4 rounded-pill text-danger">Read Notice</a>
                </div>
            </div>
            `
        }).join('');
        
        let recentHtml = '';
        if (recent.length > 0) {
            recentHtml = `<h4 class="font-serif fw-bold mb-4">Recent Notices</h4>` + recent.map(f => {
                let dateStr = f.created_at ? new Date(f.created_at).toLocaleDateString('en-IN', {month:'long', day:'numeric', year:'numeric'}) : '';
                let demoLabel = f.title.toLowerCase().includes('sample') || f.title.toLowerCase().includes('demo') ? `<span class="badge bg-secondary ms-2">Sample / Demo Notice</span>` : '';
                return `
                <div class="card border-0 shadow-sm mb-4">
                    <div class="card-body p-4">
                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <span class="badge bg-light text-danger border">Notice</span>
                            <span class="text-muted small">${dateStr}</span>
                        </div>
                        <h4 class="font-serif fw-bold mb-2">${f.title} ${demoLabel}</h4>
                        <p class="text-secondary mb-3">${f.content ? f.content.substring(0, 100) + '...' : ''}</p>
                        <a href="notice-details.html?id=${f.id}" class="btn btn-sm btn-outline-danger px-3 rounded-pill">Read Notice</a>
                    </div>
                </div>
                `
            }).join('');
        }
        latestContainer.innerHTML += recentHtml;
        
        if(olderContainer) {
            if(older.length === 0) olderContainer.innerHTML = '<p class="text-muted small">No older notices found.</p>';
            else {
                olderContainer.innerHTML = older.map(f => {
                    let dateStr = f.created_at ? new Date(f.created_at).toLocaleDateString('en-IN', {month:'short', day:'numeric'}) : '';
                    let demoLabel = f.title.toLowerCase().includes('sample') || f.title.toLowerCase().includes('demo') ? ` <span class="badge bg-secondary" style="font-size: 0.6rem;">Demo</span>` : '';
                    return `
                    <div class="card border-0 bg-transparent border-bottom mb-3 pb-3 rounded-0">
                        <div class="card-body p-0">
                            <span class="text-muted small">${dateStr}</span>
                            <h6 class="fw-bold mb-1">${f.title}${demoLabel}</h6>
                            <a href="notice-details.html?id=${f.id}" class="small text-danger text-decoration-none fw-bold">Read &rarr;</a>
                        </div>
                    </div>
                    `
                }).join('');
            }
        }

    } catch (e) {
        latestContainer.innerHTML = '<div class="alert alert-danger p-4 w-100">Error loading data. Please try again later.</div>';
    }
});
