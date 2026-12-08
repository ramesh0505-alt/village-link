
const API_BASE = "http://localhost:3001/api";

async function fetchAPI(endpoint) {
    try {
        const response = await fetch(API_BASE + endpoint);
        if (!response.ok) throw new Error('API Error');
        return await response.json();
    } catch (err) {
        console.error('Fetch error:', err);
        return null; // Return null to signify error
    }
}
