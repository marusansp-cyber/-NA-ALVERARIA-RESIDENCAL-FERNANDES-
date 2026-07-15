import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace placeholders
content = content.replace('[NOME DA IMOBILIÁRIA]', 'Residencial Fernandes Oliveira')
content = content.replace('[WHATSAPP]', '5533999032281')
content = content.replace('[EMAIL DE CONTATO]', 'marusanspc@gmail.com')
content = content.replace('[INSTAGRAM]', 'https://instagram.com/marusansp')
content = content.replace('[ENDEREÇO]', 'Rua Juiz de Fora, 109 · Centro')
content = content.replace('[METRAGEM]', '85–100')
content = content.replace('[Nº QUARTOS]', '2 a 3')
content = content.replace('[VALOR]', '300000.00')
content = content.replace('AGOSTINHO - Apartamento Tipo', 'Residencial Fernandes Oliveira')
content = content.replace('AGOSTINHO <span class="accent" aria-hidden="true">—</span><br> Apartamento Tipo', 'Residencial <br><span class="accent">Fernandes Oliveira</span>')

# Update Hero section
hero_pattern = re.compile(r'(<p class="eyebrow"[^>]*>).*?(</p>\s*<h1.*?</h1>\s*<p class="sub">).*?(</p>)', re.DOTALL)
content = hero_pattern.sub(r'\1Lançamento • São João do Oriente, MG\2Existe o apartamento certo para cada fase da sua vida. Apartamentos de 85 a 100m² e uma cobertura exclusiva de 150m². Entrega em dezembro de 2026.\3', content)

# Replace the 6 Diferenciais cards
diferenciais_section = """
        <article class="card reveal" tabindex="0">
          <div class="icon" aria-hidden="true">🚗</div>
          <h3>Garagem Coberta</h3>
          <p>19 vagas para 18 unidades &mdash; folga real para visitas, sem disputa por espaço.</p>
        </article>
        <article class="card reveal" tabindex="0">
          <div class="icon" aria-hidden="true">📐</div>
          <h3>Metragem Generosa</h3>
          <p>Apartamentos amplos (85&ndash;100m&sup2;), com plantas que valorizam a circulação e a luz natural.</p>
        </article>
        <article class="card reveal" tabindex="0">
          <div class="icon" aria-hidden="true">🛏️</div>
          <h3>Quartos Confortáveis</h3>
          <p>2 a 3 dormitórios com suíte master, pensados para privacidade e bem-estar.</p>
        </article>
        <article class="card reveal" tabindex="0">
          <div class="icon" aria-hidden="true">📍</div>
          <h3>Localização Privilegiada</h3>
          <p>No coração de São João do Oriente, com fácil acesso a comércio, serviços e lazer. <span class="ph">Rua Juiz de Fora, 109</span></p>
        </article>
        <article class="card reveal" tabindex="0">
          <div class="icon" aria-hidden="true">☀️</div>
          <h3>Energia Solar</h3>
          <p>Sustentabilidade e economia com sistema fotovoltaico de 15kWp para as áreas comuns.</p>
        </article>
        <article class="card reveal" tabindex="0">
          <div class="icon" aria-hidden="true">🛡️</div>
          <h3>Segurança CFTV</h3>
          <p>Monitoramento 24h com câmeras de alta definição em todas as áreas comuns para a sua tranquilidade.</p>
        </article>
"""
content = re.sub(r'<div class="grid">.*?</div>', f'<div class="grid">{diferenciais_section}</div>', content, count=1, flags=re.DOTALL)

# Insert New Sections before Simulador
new_sections = """
  <!-- COBERTURA -->
  <section class="section" id="cobertura" aria-labelledby="cobertura-title">
    <div class="container">
      <p class="eyebrow reveal" aria-hidden="true">Exclusividade</p>
      <h2 class="section-title reveal" id="cobertura-title">A Cobertura</h2>
      <p class="section-sub reveal">O topo do prédio é seu. Apenas 1 unidade exclusiva de 150m&sup2;.</p>
      <div class="grid" style="grid-template-columns: 1fr; max-width: 800px; margin: 0 auto;">
        <article class="card reveal" tabindex="0" style="text-align: center; border-color: var(--gold-dark); padding: 40px;">
          <div class="icon" aria-hidden="true" style="margin: 0 auto 20px;">⭐</div>
          <h3 style="font-size: 2rem; color: var(--gold);">Cobertura 150m&sup2;</h3>
          <p style="font-size: 1.1rem; margin-bottom: 20px;">Um corredor privativo antecede a porta da única cobertura do residencial.</p>
          <ul style="list-style: none; padding: 0; text-align: left; max-width: 400px; margin: 0 auto 30px; display: flex; flex-direction: column; gap: 10px; color: var(--muted);">
            <li><strong style="color: var(--gold);">✓</strong> Hall de acesso exclusivo</li>
            <li><strong style="color: var(--gold);">✓</strong> Terraço gourmet com bancada</li>
            <li><strong style="color: var(--gold);">✓</strong> Suíte com acabamento em mármore</li>
            <li><strong style="color: var(--gold);">✓</strong> Amplo espaço para personalização</li>
          </ul>
          <div style="font-size: 2.2rem; font-weight: 800; color: var(--text);">R$ 690.000,00</div>
          <p style="font-size: 0.9rem; color: var(--muted); margin-top: 5px;">+ entrada 20% &middot; 36x S/J</p>
        </article>
      </div>
    </div>
  </section>

  <!-- FICHA TÉCNICA -->
  <section class="section" id="ficha-tecnica" style="background: var(--surface);" aria-labelledby="ficha-title">
    <div class="container">
      <p class="eyebrow reveal" aria-hidden="true">Ficha técnica</p>
      <h2 class="section-title reveal" id="ficha-title">O empreendimento em números</h2>
      <div class="grid" style="grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); margin-top: 40px;">
        <div class="reveal" style="padding: 20px; border-bottom: 1px solid var(--line);">
          <div style="font-size: 0.75rem; text-transform: uppercase; color: var(--muted); margin-bottom: 5px; font-weight: 700;">Estrutura</div>
          <div style="font-size: 1.1rem; font-weight: 600; color: var(--text);">Pilotis + 4 pav. + cob.</div>
        </div>
        <div class="reveal" style="padding: 20px; border-bottom: 1px solid var(--line);">
          <div style="font-size: 0.75rem; text-transform: uppercase; color: var(--muted); margin-bottom: 5px; font-weight: 700;">Unidades</div>
          <div style="font-size: 1.1rem; font-weight: 600; color: var(--text);">18 aptos + 1 cobertura</div>
        </div>
        <div class="reveal" style="padding: 20px; border-bottom: 1px solid var(--line);">
          <div style="font-size: 0.75rem; text-transform: uppercase; color: var(--muted); margin-bottom: 5px; font-weight: 700;">Água</div>
          <div style="font-size: 1.1rem; font-weight: 600; color: var(--text);">Poço artesiano</div>
        </div>
        <div class="reveal" style="padding: 20px; border-bottom: 1px solid var(--line);">
          <div style="font-size: 0.75rem; text-transform: uppercase; color: var(--muted); margin-bottom: 5px; font-weight: 700;">Lazer</div>
          <div style="font-size: 1.1rem; font-weight: 600; color: var(--text);">Área gourmet / unidade</div>
        </div>
      </div>
    </div>
  </section>
"""
content = content.replace('<!-- SIMULADOR -->', new_sections + '\n  <!-- SIMULADOR -->')

# Update Contato 
contato_replacement = """
      <div class="contact-grid">
        <div class="contact-item reveal">
          <div class="icon" aria-hidden="true">💬</div>
          <h4>WhatsApp</h4>
          <a href="https://wa.me/5533999032281" target="_blank" rel="noopener noreferrer">Falar com Marusan</a>
        </div>
        <div class="contact-item reveal">
          <div class="icon" aria-hidden="true">✉️</div>
          <h4>E-mail</h4>
          <a href="mailto:marusanspc@gmail.com">marusanspc@gmail.com</a>
        </div>
        <div class="contact-item reveal">
          <div class="icon" aria-hidden="true">🏢</div>
          <h4>Sobre o Empreendimento</h4>
          <p><strong>AF Empreendimentos</strong><br>CNPJ 51.036.711/0001-57<br>Rua Juiz de Fora, 109 - São João do Oriente/MG</p>
          <div class="socials">
"""
content = re.sub(r'<div class="contact-grid">.*?<div class="socials">', contato_replacement, content, count=1, flags=re.DOTALL)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("HTML merged successfully")
