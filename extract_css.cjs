const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf-8');
const styleRegex = /<style>([\s\S]*?)<\/style>/;
const match = html.match(styleRegex);

if (match) {
  let css = match[1];
  
  // Write CSS to index.css
  let existingCss = fs.readFileSync('src/index.css', 'utf-8');
  fs.writeFileSync('src/index.css', existingCss + '\n' + css, 'utf-8');
  
  // Remove style tag from html
  html = html.replace(styleRegex, '');
  fs.writeFileSync('index.html', html, 'utf-8');
  console.log("CSS extracted successfully.");
} else {
  console.log("Style tag not found.");
}
