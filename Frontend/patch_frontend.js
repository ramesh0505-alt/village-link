const fs = require('fs');
const path = require('path');

const HEAD = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>VillageLink | __TITLE__</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Merriweather:wght@400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.2.3/dist/css/bootstrap.min.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>`;

// Keeping navbar and footer same, I will just extract them from index.html to save time.
const indexHtml = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const NAVBAR = indexHtml.substring(indexHtml.indexOf('<nav '), indexHtml.indexOf('</nav>') + 6);
const FOOTER_START = indexHtml.indexOf('<footer ');
const FOOTER = indexHtml.substring(FOOTER_START);

function generatePage(filename, title, content, scriptFile = '') {
  const head = HEAD.replace('__TITLE__', title);
  // Footer already has scripts at the end, I'll replace the placeholder if it was there, but it's raw footer.
  // Actually, I'll just append the script manually before </body>
  let footerClean = FOOTER.replace(/<script src="js\/.*\.js"><\/script>/g, '');
  footerClean = footerClean.replace('</body>', '');
  footerClean = footerClean.replace('</html>', '');
  
  let pageScript = `<script src="js/api.js"></script><script src="js/main.js"></script>`;
  if (scriptFile) pageScript += `<script src="js/${scriptFile}"></script>`;
  
  let finalHtml = head + NAVBAR + content + footerClean + pageScript + '</body></html>';
  fs.writeFileSync(path.join(__dirname, filename), finalHtml);
}

// GALLERY PAGE
const galleryContent = `
  <section class="py-5 bg-dark text-white text-center border-bottom border-secondary">
    <div class="container">
      <h1 class="font-serif display-4 fw-bold mb-3">Village Gallery</h1>
      <p class="lead text-white-50">Glimpses of our life, culture, and community.</p>
    </div>
  </section>
  <section class="py-section-lg bg-offwhite min-vh-100">
    <div class="container">
      <div class="gallery-wrapper" id="full-gallery">
        <div class="gallery-item large"><img src="images/traditional-village-celebration.jpg" alt="Culture"></div>
        <div class="gallery-item"><img src="images/events_demo.jpg" alt="Event"></div>
        <div class="gallery-item"><img src="images/health_demo.jpg" alt="Health"></div>
        <div class="gallery-item"><img src="images/festival_demo.jpg" alt="Festival"></div>
        <div class="gallery-item large"><img src="images/village_vertical_demo.jpg" alt="Vertical"></div>
        <div class="gallery-item"><img src="images/about_village.jpg" alt="Village"></div>
        <div class="gallery-item"><img src="images/service_demo.jpg" alt="Service"></div>
      </div>
    </div>
  </section>
`;
generatePage('gallery.html', 'Gallery', galleryContent);

// CONTACT PAGE
const contactContent = `
  <section class="py-5 bg-light border-bottom">
    <div class="container text-center">
      <h1 class="font-serif display-4 fw-bold text-dark mb-3">Contact Us</h1>
      <p class="lead text-secondary max-w-700 mx-auto mb-0">Reach out for any queries or official village information.</p>
    </div>
  </section>
  <section class="py-section-lg bg-white min-vh-100">
    <div class="container">
      <div class="row">
        <div class="col-lg-6 mb-5 mb-lg-0">
            <div class="bg-offwhite p-5 border h-100">
                <h3 class="font-serif mb-4">Official Contacts</h3>
                <div class="mb-4">
                    <h5 class="fw-bold">Panchayat Office</h5>
                    <p class="text-secondary mb-1"><i class="fas fa-map-marker-alt text-primary me-2"></i> Main Village Square, Central District</p>
                    <p class="text-secondary mb-1"><i class="fas fa-phone-alt text-primary me-2"></i> +91 12345 67890</p>
                    <p class="text-secondary"><i class="fas fa-envelope text-primary me-2"></i> contact@villagelink.demo</p>
                </div>
                <div class="mb-4">
                    <h5 class="fw-bold">Working Hours</h5>
                    <p class="text-secondary mb-1">Monday - Saturday: 9:00 AM - 5:00 PM</p>
                    <p class="text-secondary">Sunday: Closed</p>
                </div>
            </div>
        </div>
        <div class="col-lg-6">
            <form class="bg-white p-5 border shadow-sm">
                <h3 class="font-serif mb-4">Send a Message</h3>
                <div class="mb-3">
                    <label class="form-label text-uppercase tracking-wider small fw-bold">Name</label>
                    <input type="text" class="form-control rounded-0">
                </div>
                <div class="mb-3">
                    <label class="form-label text-uppercase tracking-wider small fw-bold">Email/Phone</label>
                    <input type="text" class="form-control rounded-0">
                </div>
                <div class="mb-4">
                    <label class="form-label text-uppercase tracking-wider small fw-bold">Message</label>
                    <textarea class="form-control rounded-0" rows="5"></textarea>
                </div>
                <button type="button" class="btn btn-dark rounded-0 px-5 py-3 fw-bold w-100 text-uppercase tracking-wider">Send Message</button>
            </form>
        </div>
      </div>
    </div>
  </section>
`;
generatePage('contact.html', 'Contact', contactContent);
