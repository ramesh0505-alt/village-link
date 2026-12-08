
document.addEventListener('DOMContentLoaded', async () => {
    const dataContainer = document.getElementById('data-container');
    if(!dataContainer) return;
    
    try {
        const data = await fetchAPI('/community');
        if (!data || data.length === 0) {
            dataContainer.innerHTML = '<div class="alert alert-light border p-5 text-center w-100"><p class="fs-5 text-secondary mb-0">No community posts yet. Be the first to post!</p></div>';
            return;
        }
        
        data.sort((a,b) => new Date(b.created_at) - new Date(a.created_at));
        
        dataContainer.innerHTML = data.map(f => {
            let dateStr = f.created_at ? new Date(f.created_at).toLocaleDateString('en-IN', {month:'short', day:'numeric'}) : 'Recently';
            return `
            <div class="card border-0 shadow-sm mb-4">
                <div class="card-body p-4">
                    <div class="d-flex justify-content-between mb-3">
                        <div class="d-flex align-items-center">
                            <div class="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-3" style="width: 40px; height: 40px;">
                                <i class="fas fa-user"></i>
                            </div>
                            <div>
                                <h6 class="fw-bold mb-0">${f.author || 'Community Member'}</h6>
                                <small class="text-muted">${dateStr}</small>
                            </div>
                        </div>
                        <span class="badge bg-light text-dark border">${f.category || 'General'}</span>
                    </div>
                    <h5 class="fw-bold mb-3">${f.title}</h5>
                    <p class="text-secondary mb-4">${f.content || ''}</p>
                    <div class="d-flex text-muted small">
                        <div class="me-4 cursor-pointer hover-text-primary"><i class="far fa-heart me-1"></i> Like</div>
                        <div class="cursor-pointer hover-text-primary"><i class="far fa-comment me-1"></i> Comment</div>
                    </div>
                </div>
            </div>
            `
        }).join('');
    } catch (e) {
        dataContainer.innerHTML = '<div class="alert alert-danger p-4 w-100">Error loading community posts.</div>';
    }
});
