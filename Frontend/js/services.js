
document.addEventListener('DOMContentLoaded', async () => {
    const data = await fetchAPI('/services');
    renderList(data, 'data-container', item => `
        <div class="card mb-4 border-0 shadow-sm rounded-0">
            <div class="card-body p-4 d-flex align-items-center">
                <div class="bg-light p-4 text-primary me-4 d-none d-md-block">
                    <i class="fas fa-hands-helping fs-3"></i>
                </div>
                <div class="flex-grow-1">
                    <h3 class="font-serif mb-2">${item.name}</h3>
                    <p class="text-secondary mb-0">${item.description}</p>
                </div>
                <div class="ms-3">
                    <a href="service-details.html?id=${item.id}" class="btn btn-outline-dark rounded-0 px-4">View</a>
                </div>
            </div>
        </div>
    `, "No records available in this category.");
});
    