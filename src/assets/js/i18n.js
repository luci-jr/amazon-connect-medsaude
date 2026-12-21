/* Med+Saúde — Seletor de idioma PT / EN */
(function () {
  'use strict';
  var KEY = 'medsaude_lang';
  var enMap = {
    'Início': 'Home',
    'Guia Médico': 'Medical Guide',
    'Planos': 'Plans',
    'Sobre Nós': 'About Us',
    'Apresentação': 'Presentation',
    'Agendar Consulta': 'Book Appointment',
    'Falar com a Iara': 'Talk to Iara'
  };
  function apply(lang) {
    var safe = lang === 'en' ? 'en' : 'pt';
    localStorage.setItem(KEY, safe);
    document.documentElement.lang = safe === 'en' ? 'en' : 'pt-BR';
    document.querySelectorAll('nav a, nav button, .nav-link').forEach(function (el) {
      if (!el.dataset.origText) el.dataset.origText = el.textContent.trim();
      var orig = el.dataset.origText;
      if (safe === 'en' && enMap[orig]) el.textContent = enMap[orig];
      else if (safe === 'pt' && orig) el.textContent = orig;
    });
    document.querySelectorAll('#medsaude-lang-toggle button').forEach(function (btn) {
      var active = btn.dataset.lang === safe;
      btn.style.background = active ? '#0284c7' : 'transparent';
      btn.style.color = active ? '#ffffff' : '#0f172a';
      btn.setAttribute('aria-pressed', String(active));
    });
  }
  function init() {
    if (document.getElementById('medsaude-lang-toggle')) return;
    var wrap = document.createElement('div');
    wrap.id = 'medsaude-lang-toggle';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Language selector');
    wrap.style.cssText = 'position:fixed;bottom:20px;left:20px;z-index:9999;display:inline-flex;padding:3px;border-radius:999px;background:rgba(255,255,255,0.92);border:1px solid rgba(2,132,199,0.45);box-shadow:0 6px 18px rgba(15,23,42,0.18);font-family:Plus Jakarta Sans,system-ui,sans-serif;font-size:12px;font-weight:700;backdrop-filter:blur(8px);';
    ['pt', 'en'].forEach(function (code) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.lang = code;
      btn.textContent = code.toUpperCase();
      btn.style.cssText = 'border:0;background:transparent;color:#0f172a;padding:5px 11px;border-radius:999px;cursor:pointer;font:inherit;transition:all 0.2s;';
      btn.addEventListener('click', function () { apply(code); });
      wrap.appendChild(btn);
    });
    document.body.appendChild(wrap);
    apply(localStorage.getItem(KEY) === 'en' ? 'en' : 'pt');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
