const fs = require('fs');

// 1. Update main.tsx to use App.tsx
const mainTsx = `import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css'; // Optional if using tailwind

const rootElement = document.getElementById('simulador-react-root') || document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
`;
fs.writeFileSync('src/main.tsx', mainTsx, 'utf-8');

// 2. Update App.tsx to import Simulador
const appTsx = `import React from 'react';
import Simulador from './Simulador.js'; // Note: we can use .js or .tsx depending on Vite setup, let's use .tsx
// Wait, we need to check if Simulador exists. Yes, Simulador.tsx.

export default function App() {
  return (
    <div className="react-app-container">
      <Simulador />
    </div>
  );
}
`;
fs.writeFileSync('src/App.tsx', appTsx.replace('.js', '.tsx'), 'utf-8');

// 3. Fix CSS duplicates in index.html
let html = fs.readFileSync('index.html', 'utf-8');
html = html.replace(/\s*:root\s*{\s*\/\*\s*Default to dark if no data-theme\s*\*\/\s*}/g, '');
fs.writeFileSync('index.html', html, 'utf-8');

console.log("App and HTML fixed");
