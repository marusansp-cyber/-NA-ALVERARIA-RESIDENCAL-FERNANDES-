const fs = require('fs');

// 1. Process index.html
let html = fs.readFileSync('index.html', 'utf-8');

// Optimize fonts
html = html.replace(
  /https:\/\/fonts\.googleapis\.com\/css2\?family=Inter:wght@[0-9;]+&family=Poppins:wght@[0-9;]+&display=swap/,
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Poppins:wght@600;700;800&display=swap'
);

// Remove the inline style block and append its content to index.css
const styleRegex = /<style>([\s\S]*?)<\/style>/;
const match = html.match(styleRegex);

let cssToAppend = "";
if (match) {
  cssToAppend = match[1];
  html = html.replace(styleRegex, '');
}

// Replace teal variables in html
html = html.replace(/var\(--teal\)/g, 'var(--gold-dark)');
html = html.replace(/var\(--teal-dark\)/g, 'var(--gold-hover)');
html = html.replace(/var\(--teal-soft\)/g, 'var(--gold-soft)');

fs.writeFileSync('index.html', html, 'utf-8');

// 2. Process index.css
let css = fs.readFileSync('src/index.css', 'utf-8');
css = css.replace(/@import "tailwindcss";/g, '');

// Rename variables definitions and usages
css = css.replace(/--teal:/g, '--gold-dark-duplicate:');
css = css.replace(/--teal-dark:/g, '--gold-hover:');
css = css.replace(/--teal-soft:/g, '--gold-soft:');

css = css.replace(/var\(--teal\)/g, 'var(--gold-dark)');
css = css.replace(/var\(--teal-dark\)/g, 'var(--gold-hover)');
css = css.replace(/var\(--teal-soft\)/g, 'var(--gold-soft)');

// Append extracted CSS from html
css += '\n' + cssToAppend;

fs.writeFileSync('src/index.css', css, 'utf-8');
console.log("Corrections applied");
