
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('complaint-form');
    const msg = document.getElementById('complaint-msg');
    
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const subject = document.getElementById('subject').value;
            const description = document.getElementById('description').value;
            
            try {
                const response = await fetch(API_BASE + '/complaints', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ subject, description })
                });
                
                if (response.ok) {
                    msg.innerHTML = '<div class="alert alert-success rounded-0">Complaint submitted successfully.</div>';
                    form.reset();
                } else {
                    msg.innerHTML = '<div class="alert alert-danger rounded-0">Failed to submit complaint.</div>';
                }
            } catch (err) {
                msg.innerHTML = '<div class="alert alert-danger rounded-0">Network error. Please try again.</div>';
            }
        });
    }
});
