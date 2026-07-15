const fs = require('fs');

// 1. Process index.html
let html = fs.readFileSync('index.html', 'utf-8');

// Update Logo
html = html.replace(
  />Residencial Fernandes Oliveira <span aria-hidden="true">•<\/span><\/a>/g,
  '>RESIDENCIAL FERNANDES OLIVEIRA <span aria-hidden="true" style="color: var(--gold)">•</span></a>'
);

// Update WhatsApp button text
html = html.replace(
  /<span class="hide-sm">Falar no WhatsApp<\/span>/g,
  '<span class="hide-sm" style="text-transform: uppercase; font-weight: 700; letter-spacing: 0.05em;">Falar no WhatsApp</span>'
);

// Update Hero Eyebrow
html = html.replace(
  /Lançamento • São João do Oriente, MG/g,
  'LANÇAMENTO • SÃO JOÃO DO ORIENTE, MG'
);

// Update Hero Buttons
html = html.replace(
  /<a href="#tour" class="btn btn-outline">Ver Tour Virtual 360°<\/a>/g,
  '<a href="#tour" class="btn btn-outline" style="text-transform: uppercase; font-weight: 700; letter-spacing: 0.05em;">Ver Tour Virtual 360°</a>'
);
html = html.replace(
  /<a href="#agendar" class="btn btn-gold btn-pulse">Agendar Visita<\/a>/g,
  '<a href="#agendar" class="btn btn-gold btn-pulse" style="text-transform: uppercase; font-weight: 700; letter-spacing: 0.05em;">Agendar Visita</a>'
);

// Update scroll text
html = html.replace(
  /<div class="hero-scroll" aria-hidden="true">Role para explorar ↓<\/div>/g,
  '<div class="hero-scroll" aria-hidden="true" style="text-transform: uppercase; font-weight: 700; letter-spacing: 0.1em; font-size: 0.75rem;">Role para explorar ↓</div>'
);

fs.writeFileSync('index.html', html, 'utf-8');

// 2. Process index.css
let css = fs.readFileSync('src/index.css', 'utf-8');

// Make hero h1 bigger and fix mobile logo
css += `
@media (max-width: 600px) {
  .logo {
    font-size: 0.85rem !important;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 65vw;
  }
}
.hero h1 {
  font-size: clamp(3rem, 8vw, 5.5rem) !important;
  line-height: 1.1 !important;
}
.hero .eyebrow {
  letter-spacing: 0.1em;
  font-weight: 700;
  font-size: 0.85rem;
}
.hero p.sub {
  font-size: 1.15rem;
  max-width: 600px;
}
`;

fs.writeFileSync('src/index.css', css, 'utf-8');
console.log("Design corrected");
