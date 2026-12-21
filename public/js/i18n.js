/* ==========================================================================
   Med+Saúde — Internacionalização PT-BR / EN (Integrada à Barra Superior)
   ========================================================================== */
(function () {
  'use strict';
  var KEY = 'medsaude_lang';

  var EN = {
    docTitle: 'Med+Saúde | Smart Medical Guide & Omnichannel Support',
    heroBadge: '<span class="region-dot"></span> Official Service in Curitiba (PR) &amp; Nationwide Network • Group 6 (Escola da Nuvem)',
    heroTitle: 'Find the right specialist with no lines in the <span class="text-highlight">Medical Guide</span>.',
    heroSubtitle: 'Locate cardiologists, orthopedists and clinics by specialty and location. Book your appointment in seconds by chatting with virtual assistant Iara via Chat or Voice (with instant ANS RN 623 protocol).',
    allSpecialties: 'All Specialties',
    allCities: 'All Cities',
    searchPlaceholder: 'Doctor name or neighborhood...',
    searchBtn: '<i class="fa-solid fa-search"></i> Search Guide',
    careBadge: '<i class="fa-solid fa-user-doctor"></i> Accredited Medical Team',
    careCaption: 'Care that connects',
    previewTitle: 'Intelligent Contact Center',
    previewSubtitle: 'Real-time service channel monitoring',
    pulseText: '<span class="pulse-dot"></span> 24/7 Operation',
    channels: [
      { h4: 'Online Chat (Amazon Lex)', p: 'Natural language understanding and real-time S3 search.', badge: 'Online' },
      { h4: 'Voice Channel (Agentic AI)', p: 'No rigid menus: natural speech understanding for seniors and urgencies.', badge: 'Available' },
      { h4: 'Amazon Q in Connect', p: 'Integrated knowledge base with coverage and waiting-period answers.', badge: 'Synced' },
      { h4: 'Human Handoff N1', p: 'Humanized escalation preserving full history on the agent screen.', badge: 'Short Queue' }
    ],
    navMap: {
      'Início': 'Home',
      'INÍCIO': 'HOME',
      'Guia Médico': 'Medical Guide',
      'GUIA MÉDICO': 'MEDICAL GUIDE',
      'Planos de Saúde': 'Health Plans',
      'PLANOS DE SAÚDE': 'HEALTH PLANS',
      'Sobre Nós': 'About Us',
      'SOBRE NÓS': 'ABOUT US',
      'Apresentação': 'Presentation',
      'APRESENTAÇÃO': 'PRESENTATION',
      'Entrar': 'Sign In',
      'ENTRAR': 'SIGN IN'
    }
  };

  var ptCache = null;

  function capture() {
    if (ptCache) return;
    ptCache = {
      docTitle: document.title,
      heroBadge: document.querySelector('.hero-region-pill')?.innerHTML,
      heroTitle: document.querySelector('.hero-title')?.innerHTML,
      heroSubtitle: document.querySelector('.hero-subtitle')?.textContent,
      allSpecialties: document.querySelector('#select-especialidade option[value="todas"]')?.textContent,
      allCities: document.querySelector('#select-cidade option[value="todas"]')?.textContent,
      searchPlaceholder: document.getElementById('input-busca-geral')?.getAttribute('placeholder'),
      searchBtn: document.querySelector('.hero-search-box .btn-primary')?.innerHTML,
      careBadge: document.querySelector('.human-care-badge')?.innerHTML,
      careCaption: document.querySelector('.human-care-caption')?.textContent,
      previewTitle: document.querySelector('.preview-title')?.textContent,
      previewSubtitle: document.querySelector('.preview-subtitle')?.textContent,
      pulseText: document.querySelector('.pulse-indicator')?.innerHTML,
      channels: Array.from(document.querySelectorAll('.channel-status-item')).map(function (item) {
        return {
          h4: item.querySelector('h4')?.textContent,
          p: item.querySelector('p')?.textContent,
          badge: item.querySelector('.aws-badge-pill')?.textContent
        };
      })
    };
  }

  function apply(lang) {
    capture();
    var safe = lang === 'en' ? 'en' : 'pt';
    var isEn = safe === 'en';
    localStorage.setItem(KEY, safe);
    document.documentElement.lang = isEn ? 'en' : 'pt-BR';
    document.title = isEn ? EN.docTitle : ptCache.docTitle;

    var setHtml = function (sel, val) { var el = document.querySelector(sel); if (el && val != null) el.innerHTML = val; };
    var setText = function (sel, val) { var el = document.querySelector(sel); if (el && val != null) el.textContent = val; };

    setHtml('.hero-region-pill', isEn ? EN.heroBadge : ptCache.heroBadge);
    setHtml('.hero-title', isEn ? EN.heroTitle : ptCache.heroTitle);
    setText('.hero-subtitle', isEn ? EN.heroSubtitle : ptCache.heroSubtitle);
    setText('#select-especialidade option[value="todas"]', isEn ? EN.allSpecialties : ptCache.allSpecialties);
    setText('#select-cidade option[value="todas"]', isEn ? EN.allCities : ptCache.allCities);

    var input = document.getElementById('input-busca-geral');
    if (input) input.setAttribute('placeholder', isEn ? EN.searchPlaceholder : ptCache.searchPlaceholder);

    setHtml('.hero-search-box .btn-primary', isEn ? EN.searchBtn : ptCache.searchBtn);
    setHtml('.human-care-badge', isEn ? EN.careBadge : ptCache.careBadge);
    setText('.human-care-caption', isEn ? EN.careCaption : ptCache.careCaption);
    setText('.preview-title', isEn ? EN.previewTitle : ptCache.previewTitle);
    setText('.preview-subtitle', isEn ? EN.previewSubtitle : ptCache.previewSubtitle);
    setHtml('.pulse-indicator', isEn ? EN.pulseText : ptCache.pulseText);

    document.querySelectorAll('.channel-status-item').forEach(function (item, idx) {
      var data = isEn ? EN.channels[idx] : ptCache.channels[idx];
      if (!data) return;
      var h4 = item.querySelector('h4');
      var p = item.querySelector('p');
      var b = item.querySelector('.aws-badge-pill');
      if (h4 && data.h4 != null) h4.textContent = data.h4;
      if (p && data.p != null) p.textContent = data.p;
      if (b && data.badge != null) b.textContent = data.badge;
    });

    document.querySelectorAll('nav a, nav button, .nav-link, .btn-pill-outline').forEach(function (el) {
      if (el.closest('#medsaude-lang-toggle')) return;
      var textNodes = Array.from(el.childNodes).filter(function (n) { return n.nodeType === 3 && n.textContent.trim(); });
      textNodes.forEach(function (n) {
        if (!n._origPt) n._origPt = n.textContent;
        var norm = n._origPt.replace(/\s+/g, ' ').trim();
        if (isEn && EN.navMap[norm]) n.textContent = EN.navMap[norm];
        else if (!isEn) n.textContent = n._origPt;
      });
    });

    document.querySelectorAll('#medsaude-lang-toggle button').forEach(function (btn) {
      var active = btn.dataset.lang === safe;
      btn.classList.toggle('active', active);
      btn.style.background = active ? '#0284c7' : 'transparent';
      btn.style.color = active ? '#ffffff' : '';
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function init() {
    capture();
    var syncSelects = function () {
      var isEn = localStorage.getItem(KEY) === 'en';
      var e = document.querySelector('#select-especialidade option[value="todas"]');
      var c = document.querySelector('#select-cidade option[value="todas"]');
      if (e) e.textContent = isEn ? EN.allSpecialties : (ptCache.allSpecialties || 'Todas as Especialidades');
      if (c) c.textContent = isEn ? EN.allCities : (ptCache.allCities || 'Todas as Cidades');
    };
    ['#select-especialidade', '#select-cidade'].forEach(function (sel) {
      var el = document.querySelector(sel);
      if (el && window.MutationObserver) {
        new MutationObserver(syncSelects).observe(el, { childList: true });
      }
    });
    var initial = localStorage.getItem(KEY) === 'en' ? 'en' : 'pt';
    apply(initial);
    setTimeout(syncSelects, 400);
  }

  window.MedSaudeI18n = { apply: apply };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
