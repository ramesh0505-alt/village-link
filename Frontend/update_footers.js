const fs = require('fs');
const path = require('path');
const dir = 'e:/websites/VillageLink/Frontend';

const oldFooter = `          <h3 class="font-serif text-white mb-3">VillageLink.</h3>
          <p class="text-secondary mb-4" style="max-width: 300px;">A digital platform dedicated to connecting our village, providing information, and supporting local growth.</p>`;
          
const newFooter = `          <h3 class="font-serif text-white mb-3">VillageLink.</h3>
          <p class="text-white-50 mb-1 fst-italic">"Your village, connected."</p>
          <p class="text-secondary mb-4" style="max-width: 300px;">VillageLink is a digital community information project created to make useful information about Vanukuru easier to discover.</p>`;
          
const oldBottom = `&copy; 2026 VillageLink. Designed for our community.`;
const newBottom = `&copy; 2026 VillageLink &mdash; Vanukuru Community Information Project`;

const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));
for (const file of files) {
    let content = fs.readFileSync(path.join(dir, file), 'utf8');
    let updated = false;
    
    if (content.includes(oldFooter)) {
        content = content.replace(oldFooter, newFooter);
        updated = true;
    }
    
    if (content.includes(oldBottom)) {
        content = content.replace(oldBottom, newBottom);
        updated = true;
    }
    
    if (updated) {
        fs.writeFileSync(path.join(dir, file), content);
    }
}

console.log('Footer updated.');
