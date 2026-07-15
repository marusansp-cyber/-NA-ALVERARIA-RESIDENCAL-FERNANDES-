const fs = require('fs');
let css = fs.readFileSync('src/index.css', 'utf-8');

css += `
@media (max-width: 480px) {
  .hero-cta {
    flex-direction: column;
    width: 100%;
  }
  .hero-cta .btn {
    width: 100%;
    text-align: center;
  }
}
`;

fs.writeFileSync('src/index.css', css, 'utf-8');
console.log("CTA fixed for mobile");
