
document.addEventListener('DOMContentLoaded', async () => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q');
    
    if (!q) {
        document.getElementById('search-title').innerText = "Please enter a search term.";
        document.getElementById('search-results').innerHTML = '';
        return;
    }
    
    document.getElementById('search-title').innerText = `Search Results for "${q}"`;
    const data = await fetchAPI('/search?q=' + encodeURIComponent(q));
    
    renderList(data, 'search-results', item => `
        <a href="${item.type.toLowerCase()}-details.html?id=${item.id}" class="list-group-item list-group-item-action py-4 border-bottom border-light">
            <div class="d-flex w-100 justify-content-between mb-2">
                <h5 class="mb-1 font-serif">${item.title}</h5>
                <small class="badge bg-primary rounded-0">${item.type}</small>
            </div>
            <p class="mb-1 text-secondary">${item.description}</p>
        </a>
    `, "No results found for your query. Try a different keyword.");
});
