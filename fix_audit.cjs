const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf-8');

// 1. Fix SEO Placeholders
html = html.replace(/\[URL DA PÁGINA\]/g, 'https://residencial-fernandes-oliveira.vercel.app');
html = html.replace(/\[URL DA IMAGEM\]/g, 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200');

// 2. Fix duplicated CSS variables
// Let's remove the second declaration of :root if it exists or consolidate them.
// Let's first check if there are multiple :root declarations.

fs.writeFileSync('index.html', html, 'utf-8');
console.log("Meta tags updated.");
