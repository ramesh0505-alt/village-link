
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('search-form');
    const input = document.getElementById('search-input');
    const container = document.getElementById('search-results-container');
    
    if(!form) return;
    
    // Check URL params
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q');
    if(q) {
        input.value = q;
        performSearch(q);
    }
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const query = input.value.trim();
        if(query) performSearch(query);
    });
    
    async function performSearch(query) {
        window.history.pushState({}, '', '?q=' + encodeURIComponent(query));
        container.innerHTML = '<div class="text-center py-5"><div class="spinner-border text-primary" role="status"></div><p class="mt-3">Searching...</p></div>';
        
        try {
            const data = await fetchAPI('/search?q=' + encodeURIComponent(query));
            if(!data || Object.keys(data).length === 0) {
                 container.innerHTML = '<div class="alert alert-light border p-5 text-center"><p class="fs-5 text-secondary mb-0">No results found for "'+query+'"</p></div>';
                 return;
            }
            
            let html = '<h4 class="mb-4">Search Results for "'+query+'"</h4>';
            
            // Render groups
            for(const [type, items] of Object.entries(data)) {
                if(items && items.length > 0) {
                    html += `
                        <h5 class="text-uppercase tracking-wider fw-bold mt-5 mb-3 text-secondary" style="font-size:0.9rem;">${type} (${items.length})</h5>
                        <div class="row g-4 mb-4">
                    `;
                    
                    items.forEach(item => {
                        let link = `${type.slice(0,-1)}-details.html?id=${item.id}`;
                        if(type === 'businesses') link = `business-details.html?id=${item.id}`;
                        if(type === 'places') link = `place-details.html?id=${item.id}`;
                        
                        html += `
                            <div class="col-md-6 col-lg-4">
                                <div class="card h-100 border-0 shadow-sm hover-lift">
                                    <div class="card-body">
                                        <h6 class="fw-bold mb-1">${item.name || item.title}</h6>
                                        <p class="small text-muted mb-3">${(item.description || item.content || '').substring(0,60)}...</p>
                                        <a href="${link}" class="btn btn-sm btn-outline-primary">View details</a>
                                    </div>
                                </div>
                            </div>
                        `;
                    });
                    html += '</div>';
                }
            }
            
            container.innerHTML = html;
            
        } catch(e) {
            container.innerHTML = '<div class="alert alert-danger p-4">Error performing search. Please try again later.</div>';
        }
    }
});
