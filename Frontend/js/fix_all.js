const fs = require('fs');
const files = fs.readdirSync('.');
files.filter(f => f.endsWith('.js') && f !== 'fix.js').forEach(f => {
    let data = fs.readFileSync(f, 'utf8');
    let changed = false;
    if (data.includes('\${')) {
        data = data.replace(/\\\$\{/g, '${');
        changed = true;
    }
    if (data.includes('\`')) {
        data = data.replace(/\`/g, '`');
        changed = true;
    }
    if (changed) {
        fs.writeFileSync(f, data);
        console.log('Fixed ' + f);
    }
});
