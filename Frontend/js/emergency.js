
document.addEventListener('DOMContentLoaded', async () => {
    const data = await fetchAPI('/emergency-contacts');
    renderList(data, 'emergency-container', item => `
        <div class="col-md-6 col-lg-4">
            <div class="bg-white p-5 border text-center h-100 shadow-sm hover-lift">
                <div class="text-danger mb-3"><i class="fas fa-phone-alt fs-1"></i></div>
                <h4 class="font-serif mb-1">${item.service}</h4>
                <p class="text-secondary mb-4">${item.name || 'Emergency Support'}</p>
                <h2 class="font-serif text-dark mb-4">${item.phone}</h2>
                <a href="tel:${item.phone}" class="btn btn-danger btn-lg w-100 rounded-0 fw-bold tracking-wider text-uppercase py-3">Call Now</a>
            </div>
        </div>
    `, "No emergency contacts available.");
});
