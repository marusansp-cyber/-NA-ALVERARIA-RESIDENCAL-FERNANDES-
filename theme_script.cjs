const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf-8');

// 1. Insert theme toggle button next to WhatsApp button
const toggleBtn = `
          <button id="themeToggle" class="btn btn-outline" aria-label="Alternar tema" style="margin-left: 8px; padding: 8px 12px;">
            <svg class="icon-sun" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display: none;"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
            <svg class="icon-moon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
          </button>
`;

if (!html.includes('id="themeToggle"')) {
    html = html.replace(/(<span class="hide-sm">Falar no WhatsApp<\/span>\s*<\/a>)/, '$1' + toggleBtn);
}

// 2. Insert theme toggle JS at the end of body
const js = `
      // Theme Toggle Logic
      const themeToggleBtn = document.getElementById('themeToggle');
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      const savedTheme = localStorage.getItem('theme');
      
      let currentTheme = savedTheme || (prefersDark ? 'dark' : 'light');
      document.documentElement.setAttribute('data-theme', currentTheme);
      updateThemeIcon(currentTheme);

      if(themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
          currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
          document.documentElement.setAttribute('data-theme', currentTheme);
          localStorage.setItem('theme', currentTheme);
          updateThemeIcon(currentTheme);
        });
      }

      function updateThemeIcon(theme) {
        const sun = document.querySelector('.icon-sun');
        const moon = document.querySelector('.icon-moon');
        if(sun && moon) {
          if (theme === 'dark') {
            sun.style.display = 'block';
            moon.style.display = 'none';
          } else {
            sun.style.display = 'none';
            moon.style.display = 'block';
          }
        }
      }
`;

if (!html.includes('Theme Toggle Logic')) {
    html = html.replace('// Ano atual no footer', js + '\n      // Ano atual no footer');
}

fs.writeFileSync('index.html', html, 'utf-8');
console.log("Theme toggle logic added");
