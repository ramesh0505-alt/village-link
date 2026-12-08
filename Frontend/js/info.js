
document.addEventListener('DOMContentLoaded', async () => {
    const content = document.getElementById('info-content');
    if(!content) return;
    
    const data = await fetchAPI('/village');
    if (data && data[0]) {
        content.innerHTML = `
            <h2 class="font-serif mb-4">Community Information</h2>
            <p class="lead text-secondary mb-5">Our village is located in the beautiful district of ${data[0].district}, ${data[0].state}. We are a growing community with a population of over ${data[0].population.toLocaleString()}.</p>
            <p>This section is dedicated to providing you with the most up-to-date information regarding our local governance, educational institutions, health facilities, transport options, and agricultural economy.</p>
            <p>Please check back regularly for official updates and announcements from the Panchayat.</p>
        `;
    } else {
        content.innerHTML = '<div class="alert alert-warning">Information currently unavailable.</div>';
    }
});
