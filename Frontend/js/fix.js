const fs = require('fs');
let data = fs.readFileSync('script.js', 'utf8');
data = data.replace(/\\\$\{/g, '${');
data = data.replace(/\\`/g, '`');
fs.writeFileSync('script.js', data);
console.log('Fixed script.js');
